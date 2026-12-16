<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * What a textile listing needs that a food listing did not.
 *
 *  - price_minor may be null: "price on request". Such a product is shown with
 *    a WhatsApp enquiry instead of a price and can never be ordered (see
 *    Product::scopeOrderable), so a missing price is never charged as zero.
 *  - cutout: the photograph is shot on white and is blended into the card.
 *  - bundled_images: the photographs shipped with the website and app, main
 *    first, for a product that has no upload yet.
 *  - color, per language.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->unsignedBigInteger('price_minor')->nullable()->change();
            $table->boolean('cutout')->default(false);
            $table->json('bundled_images')->nullable();
        });

        Schema::table('product_translations', function (Blueprint $table) {
            $table->string('color', 80)->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('product_translations', fn (Blueprint $table) => $table->dropColumn('color'));
        Schema::table('products', function (Blueprint $table) {
            $table->dropColumn(['cutout', 'bundled_images']);
        });
    }
};
