<script setup>
import { ref, computed, watch } from 'vue'
import { api, toMinor } from '../api'
import { say, complain } from '../toast'
import PhotoField from './PhotoField.vue'

/**
 * Adding a product.
 *
 * Two requests, in this order: the row, then the photograph. There is nothing
 * to attach a file to until the product exists, and doing it the other way
 * round would mean orphaned files every time a name was rejected.
 */
const props = defineProps({ categories: { type: Array, default: () => [] } })
const emit = defineEmits(['close', 'created'])

const form = ref({
  id: '',
  category_id: props.categories[0]?.[0] ?? '',
  price: '',
  az: '', en: '', ru: '',
  desc_az: '', desc_en: '', desc_ru: '',
  // The size, shown beside the price: "45 × 45 sm".
  size_az: '', size_en: '', size_ru: '',
  color_az: '', color_en: '', color_ru: '',
  in_stock: true,
  is_popular: false,
  cutout: false,
})
const photo = ref(null)
const busy = ref(false)

/* The id is permanent — it is written into every order line this product ever
   appears on — so it is offered rather than imposed: derived from the name
   while it has not been edited by hand, and then left alone. */
const idTouched = ref(false)

/* The size is the same numbers in every language; only "sm" changes. Typed in
   Azerbaijani, it is copied across until somebody edits the others. */
const sizeTouched = ref(false)
watch(() => form.value.size_az, v => {
  if (sizeTouched.value) return
  form.value.size_en = v.replace(/\bsm\b/g, 'cm')
  form.value.size_ru = v.replace(/\bsm\b/g, 'см')
})
const slug = text => text
  .toLowerCase()
  .replace(/ə/g, 'e').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ü/g, 'u')
  .replace(/ğ/g, 'g').replace(/ş/g, 's').replace(/ç/g, 'c')
  .normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '')
  .slice(0, 60)

watch(() => form.value.az, name => { if (!idTouched.value) form.value.id = slug(name) })

const idOk = computed(() => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(form.value.id) && form.value.id.length >= 3)
// An empty price is allowed: the product is listed as "price on request".
const priceOk = computed(() => String(form.value.price).trim() === '' || Number(form.value.price) > 0)
const ready = computed(() => idOk.value && form.value.az.trim() && priceOk.value)
const t = v => v.trim() || undefined

/* A fake product row, so the photo control is the same component here as in
   the table rather than a second one that drifts from it. */
const pending = computed(() => ({ id: form.value.id, image_url: null, thumb_url: null, has_upload: false }))

async function submit () {
  if (!ready.value) return
  busy.value = true

  try {
    const created = await api('/admin/products', {
      method: 'POST',
      body: {
        id: form.value.id,
        category_id: form.value.category_id,
        price_minor: String(form.value.price).trim() === '' ? null : toMinor(form.value.price),
        // Textiles are sold by the piece; nothing is weighed.
        unit_kind: 'pc',
        unit_qty: 1,
        in_stock: form.value.in_stock,
        is_popular: form.value.is_popular,
        cutout: form.value.cutout,
        translations: Object.fromEntries(['az', 'en', 'ru'].map(l => [l, {
          name: t(form.value[l]),
          description: t(form.value[`desc_${l}`]),
          unit_label: t(form.value[`size_${l}`]),
          color: t(form.value[`color_${l}`]),
        }])),
      },
    })

    let final = created
    if (photo.value) {
      const body = new FormData()
      body.append('photo', photo.value)
      try {
        final = await api(`/admin/products/${created.id}/photo`, { method: 'POST', body })
      } catch (e) {
        // The product is real either way; say which half failed rather than
        // implying nothing happened.
        complain({ message: `Məhsul yaradıldı, amma şəkil yüklənmədi: ${e.message}` })
      }
    }

    say(`${final.name?.az ?? final.id} əlavə edildi`)
    emit('created', final)
  } catch (e) {
    complain(e)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div class="a-scrim" @click="emit('close')"></div>
  <aside class="a-drawer">
    <div class="a-drawer__head">
      <h2>Yeni məhsul</h2>
      <button class="a-x" aria-label="Bağla" @click="emit('close')">×</button>
    </div>

    <div class="a-sec" style="margin-top:0">
      <h3>Şəkil</h3>
      <PhotoField :subject="pending" deferred @picked="photo = $event" />
      <p class="a-muted" style="font-size:.76rem; margin:8px 0 0">
        JPEG, PNG və ya WebP · 8 MB-a qədər. Şəkil məhsul yaradıldıqdan sonra yüklənir.
      </p>
    </div>

    <div class="a-sec">
      <h3>Ad</h3>
      <div class="a-field">
        <label for="np-az">Azərbaycanca <b style="color:var(--danger)">*</b></label>
        <input id="np-az" v-model="form.az" class="a-in" placeholder="Şirvan Kilim">
      </div>
      <div class="a-field">
        <label for="np-en">İngiliscə</label>
        <input id="np-en" v-model="form.en" class="a-in" placeholder="Shirvan Kilim">
      </div>
      <div class="a-field">
        <label for="np-ru">Rusca</label>
        <input id="np-ru" v-model="form.ru" class="a-in" placeholder="Ширван Килим">
      </div>
    </div>

    <div class="a-sec">
      <h3>Təsvir</h3>
      <div class="a-field">
        <label for="np-daz">Azərbaycanca</label>
        <textarea id="np-daz" v-model="form.desc_az" class="a-in" maxlength="600"
                  placeholder="Naxışın mənşəyi, parça, tikmə…"></textarea>
      </div>
      <div class="a-field">
        <label for="np-den">İngiliscə</label>
        <textarea id="np-den" v-model="form.desc_en" class="a-in" maxlength="600"></textarea>
      </div>
      <div class="a-field">
        <label for="np-dru">Rusca</label>
        <textarea id="np-dru" v-model="form.desc_ru" class="a-in" maxlength="600"></textarea>
      </div>
    </div>

    <div class="a-sec">
      <h3>Kod (dəyişdirilə bilməz)</h3>
      <input v-model="form.id" class="a-in" :class="{ 'a-in--dirty': form.id && !idOk }"
             @input="idTouched = true" placeholder="sirvan-kilim">
      <p class="a-muted" style="font-size:.76rem; margin:6px 0 0">
        Yalnız kiçik hərflər, rəqəmlər və defis. Sonradan dəyişdirmək mümkün deyil —
        bu kod bütün sifariş sətirlərində qalır.
      </p>
    </div>

    <div class="a-sec">
      <h3>Bölmə və qiymət</h3>
      <div class="a-field">
        <label for="np-cat">Bölmə</label>
        <select id="np-cat" v-model="form.category_id" class="a-in">
          <option v-for="[id, name] in categories" :key="id" :value="id">{{ name }}</option>
        </select>
      </div>
      <div class="a-field">
        <label for="np-price">Qiymət (₼)</label>
        <input id="np-price" v-model="form.price" class="a-in" :class="{ 'a-in--dirty': !priceOk }" inputmode="decimal" placeholder="60.00">
      </div>
      <p class="a-muted" style="font-size:.76rem; margin:0">
        Boş buraxsanız, məhsul saytda “Qiymət sorğu ilə” kimi görünür və sifariş edilə bilməz.
      </p>
    </div>

    <div class="a-sec">
      <h3>Ölçü</h3>
      <div class="a-row">
        <input v-model="form.size_az" class="a-in" placeholder="45 × 45 sm" aria-label="Ölçü, azərbaycanca">
        <input v-model="form.size_en" class="a-in" placeholder="45 × 45 cm" aria-label="Ölçü, ingiliscə" @input="sizeTouched = true">
        <input v-model="form.size_ru" class="a-in" placeholder="45 × 45 см" aria-label="Ölçü, rusca" @input="sizeTouched = true">
      </div>
    </div>

    <div class="a-sec">
      <h3>Rəng</h3>
      <div class="a-row">
        <input v-model="form.color_az" class="a-in" placeholder="Qırmızı" aria-label="Rəng, azərbaycanca">
        <input v-model="form.color_en" class="a-in" placeholder="Red" aria-label="Rəng, ingiliscə">
        <input v-model="form.color_ru" class="a-in" placeholder="Красный" aria-label="Rəng, rusca">
      </div>
    </div>

    <div class="a-sec">
      <div class="a-row">
        <label class="a-sw"><input type="checkbox" v-model="form.in_stock"><span>Stokda</span></label>
        <label class="a-sw"><input type="checkbox" v-model="form.is_popular"><span>Seçilmiş</span></label>
        <label class="a-sw"><input type="checkbox" v-model="form.cutout"><span>Ağ fonda çəkilib</span></label>
      </div>
    </div>

    <div class="a-sec a-row">
      <button class="a-btn" :disabled="!ready || busy" @click="submit">
        {{ busy ? '…' : 'Məhsulu əlavə et' }}
      </button>
      <button class="a-btn a-btn--ghost" :disabled="busy" @click="emit('close')">Ləğv et</button>
    </div>
  </aside>
</template>
