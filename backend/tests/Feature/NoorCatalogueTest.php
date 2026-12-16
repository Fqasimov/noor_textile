<?php

namespace Tests\Feature;

use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

/**
 * Noor Textile's own catalogue, seeded from the repository's real shared/
 * folder rather than the frozen fixture the rest of the suite uses.
 */
class NoorCatalogueTest extends TestCase
{
    use RefreshDatabase;

    private array $catalogue;

    protected function setUp(): void
    {
        parent::setUp();

        config(['noor.shared_path' => base_path('../shared')]);
        $this->catalogue = json_decode((string) file_get_contents(base_path('../shared/catalogue.json')), true, 512, JSON_THROW_ON_ERROR);
        $this->seedCatalogue();
    }

    private function onRequest(): string
    {
        return collect($this->catalogue['products'])->firstWhere('price_minor', null)['id'];
    }

    public function test_the_real_catalogue_seeds_and_is_served_whole(): void
    {
        $this->getJson('/api/catalogue')
            ->assertOk()
            ->assertJsonCount(count($this->catalogue['products']), 'products')
            ->assertJsonCount(count($this->catalogue['categories']), 'categories');
    }

    public function test_a_price_on_request_product_is_listed_without_a_price(): void
    {
        $id = $this->onRequest();
        $row = collect($this->getJson('/api/catalogue')->json('products'))->firstWhere('id', $id);

        $this->assertNotNull($row, 'an unpriced product still appears in the catalogue');
        $this->assertNull($row['price_minor']);
        $this->assertTrue($row['price_on_request']);
        $this->assertNull($row['discount']);
    }

    public function test_a_price_on_request_product_cannot_be_ordered(): void
    {
        $this->postJson('/api/orders/quote', [
            'lines' => [['product_id' => $this->onRequest(), 'qty' => 1]],
        ])->assertJsonPath('unavailable_product_ids', [$this->onRequest()])
            ->assertJsonPath('subtotal_minor', 0);

        $this->assertFalse(Product::orderable()->whereKey($this->onRequest())->exists());
    }

    public function test_textile_fields_reach_the_catalogue(): void
    {
        $row = collect($this->getJson('/api/catalogue')->json('products'))->firstWhere('id', 'sirvan-kilim');

        $this->assertSame(6000, $row['price_minor']);
        $this->assertSame('Qırmızı', $row['color']['az']);
        $this->assertSame('45 × 45 sm', $row['unit_label']['az']);
        $this->assertTrue($row['cutout']);
        $this->assertSame(['sirvan-kilim.jpg', 'sirvan-kilim-2.jpg'], $row['images']);
    }

    public function test_the_panel_can_clear_and_set_a_price_and_colour(): void
    {
        $this->signInAs(User::factory()->create(['role' => 'admin']));

        $this->patchJson('/api/admin/products/gollu', ['price_minor' => null])
            ->assertOk()->assertJsonPath('price_minor', null);

        $this->patchJson('/api/admin/products/gollu', [
            'price_minor' => 8000,
            'translations' => ['az' => ['color' => 'Qəhvəyi']],
        ])->assertOk()
            ->assertJsonPath('price_minor', 8000)
            ->assertJsonPath('color.az', 'Qəhvəyi');
    }

    public function test_a_discount_needs_a_price(): void
    {
        $this->signInAs(User::factory()->create(['role' => 'admin']));

        $this->patchJson("/api/admin/products/{$this->onRequest()}", [
            'discount_kind' => 'percent', 'discount_percent' => 10,
        ])->assertStatus(422);
    }
}
