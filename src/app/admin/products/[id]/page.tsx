'use client'

import { useEffect, useState, useRef, useCallback } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { cn, slugify } from '@/lib/utils'
import type { ProductSize } from '@/lib/types'

const CATEGORIES = ['sunglasses', 'eyeglasses', 'accessories', 'limited-edition']

const DEFAULT_SIZES: ProductSize[] = [
  { size: 'XS', lensWidth: '47', bridgeWidth: '20', templeLength: '140' },
  { size: 'S',  lensWidth: '49', bridgeWidth: '21', templeLength: '140' },
  { size: 'M',  lensWidth: '51', bridgeWidth: '22', templeLength: '145' },
  { size: 'L',  lensWidth: '53', bridgeWidth: '23', templeLength: '145' },
  { size: 'XL', lensWidth: '55', bridgeWidth: '24', templeLength: '150' },
  { size: 'XXL',lensWidth: '57', bridgeWidth: '25', templeLength: '150' },
]

interface UploadedImage {
  url: string
  file?: File
  uploading?: boolean
  error?: string
  existing?: boolean
}

interface FormErrors { [key: string]: string }

function SectionDivider({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3 my-6">
      <span className="text-xs font-semibold text-boutiq-gray60 uppercase tracking-widest whitespace-nowrap">{title}</span>
      <div className="flex-1 h-px bg-boutiq-gray8" />
    </div>
  )
}

function Toggle({ checked, onChange, label, description }: {
  checked: boolean; onChange: (v: boolean) => void; label: string; description?: string
}) {
  return (
    <label className="flex items-center justify-between cursor-pointer">
      <div>
        <p className="text-sm font-medium text-boutiq-black">{label}</p>
        {description && <p className="text-xs text-boutiq-gray60 mt-0.5">{description}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative inline-flex w-10 h-6 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-boutiq-black/20 flex-shrink-0 ml-4',
          checked ? 'bg-boutiq-black' : 'bg-boutiq-gray15'
        )}
      >
        <span className={cn('inline-block w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform mt-1', checked ? 'translate-x-5' : 'translate-x-1')} />
      </button>
    </label>
  )
}

export default function EditProductPage() {
  const router = useRouter()
  const params = useParams()
  const productId = params.id as string
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [loading, setLoading] = useState(true)
  const [productName, setProductName] = useState('')
  const [name, setName] = useState('')
  const [slug, setSlug] = useState('')
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false)
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [salePrice, setSalePrice] = useState('')
  const [stock, setStock] = useState('')
  const [category, setCategory] = useState(CATEGORIES[0])
  const [isNew, setIsNew] = useState(false)
  const [isSale, setIsSale] = useState(false)
  const [isActive, setIsActive] = useState(true)
  const [features, setFeatures] = useState<string[]>([''])
  const [sizes, setSizes] = useState<ProductSize[]>(DEFAULT_SIZES)
  const [images, setImages] = useState<UploadedImage[]>([])
  const [dragging, setDragging] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [successMsg, setSuccessMsg] = useState('')

  useEffect(() => {
    async function fetchProduct() {
      setLoading(true)
      try {
        const res = await fetch(`/api/products/${productId}`)
        if (!res.ok) throw new Error('Not found')
        const data = await res.json()
        const p = data.product ?? data
        setProductName(p.name)
        setName(p.name)
        setSlug(p.slug)
        setSlugManuallyEdited(true)
        setDescription(p.description ?? '')
        setPrice(String(p.price))
        setSalePrice(p.salePrice ? String(p.salePrice) : '')
        setStock(String(p.stock ?? 0))
        setCategory(p.category ?? CATEGORIES[0])
        setIsNew(p.isNew ?? false)
        setIsSale(p.isSale ?? false)
        setIsActive(p.isActive ?? true)
        setFeatures(p.features?.length ? p.features : [''])
        setSizes(p.sizes?.length ? p.sizes : DEFAULT_SIZES)
        setImages((p.images ?? []).map((url: string) => ({ url, existing: true })))
      } catch {
        setErrors({ fetch: 'Failed to load product.' })
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [productId])

  function handleNameChange(val: string) {
    setName(val)
    if (!slugManuallyEdited) setSlug(slugify(val))
  }

  async function uploadFile(file: File): Promise<string> {
    const form = new FormData()
    form.append('file', file)
    const res = await fetch('/api/upload', { method: 'POST', body: form })
    if (!res.ok) throw new Error('Upload failed')
    const data = await res.json()
    return data.url as string
  }

  const handleFiles = useCallback(async (files: FileList | File[]) => {
    const validFiles = Array.from(files).filter(f => f.type.startsWith('image/'))
    if (validFiles.length === 0) return
    const newImages: UploadedImage[] = validFiles.map(file => ({ url: URL.createObjectURL(file), file, uploading: true }))
    setImages(prev => [...prev, ...newImages])
    for (const file of validFiles) {
      try {
        const uploadedUrl = await uploadFile(file)
        setImages(prev => prev.map(img => img.file === file ? { url: uploadedUrl, uploading: false } : img))
      } catch {
        setImages(prev => prev.map(img => img.file === file ? { ...img, uploading: false, error: 'Upload failed' } : img))
      }
    }
  }, [])

  function handleDrop(e: React.DragEvent) { e.preventDefault(); setDragging(false); handleFiles(e.dataTransfer.files) }
  function handleDragOver(e: React.DragEvent) { e.preventDefault(); setDragging(true) }
  function handleDragLeave() { setDragging(false) }
  function removeImage(index: number) { setImages(prev => prev.filter((_, i) => i !== index)) }
  function moveImage(from: number, to: number) {
    if (to < 0 || to >= images.length) return
    setImages(prev => { const next = [...prev]; const [item] = next.splice(from, 1); next.splice(to, 0, item); return next })
  }

  function addFeature() { setFeatures(prev => [...prev, '']) }
  function updateFeature(index: number, value: string) { setFeatures(prev => prev.map((f, i) => i === index ? value : f)) }
  function removeFeature(index: number) { setFeatures(prev => prev.filter((_, i) => i !== index)) }
  function updateSize(index: number, field: keyof ProductSize, value: string) {
    setSizes(prev => prev.map((s, i) => i === index ? { ...s, [field]: value } : s))
  }

  function validate(): boolean {
    const errs: FormErrors = {}
    if (!name.trim()) errs.name = 'Product name is required'
    if (!slug.trim()) errs.slug = 'Slug is required'
    if (!price || isNaN(Number(price)) || Number(price) <= 0) errs.price = 'Valid price is required'
    if (salePrice && (isNaN(Number(salePrice)) || Number(salePrice) <= 0)) errs.salePrice = 'Sale price must be a positive number'
    if (!stock || isNaN(Number(stock)) || Number(stock) < 0) errs.stock = 'Valid stock is required'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    try {
      const payload = {
        name: name.trim(),
        slug: slug.trim(),
        description: description.trim(),
        price: Number(price),
        salePrice: salePrice ? Number(salePrice) : undefined,
        stock: Number(stock),
        category,
        isNew,
        isSale,
        isActive,
        features: features.filter(f => f.trim()),
        sizes,
        images: images.filter(img => !img.uploading && !img.error).map(img => img.url),
      }
      const res = await fetch(`/api/products/${productId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const data = await res.json()
        setErrors({ submit: data.error ?? 'Failed to save product' })
        return
      }
      setSuccessMsg('Product saved!')
      setTimeout(() => setSuccessMsg(''), 3000)
    } catch {
      setErrors({ submit: 'Network error. Please try again.' })
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete() {
    if (!confirm(`Permanently delete "${productName}"? This cannot be undone.`)) return
    setDeleting(true)
    try {
      await fetch(`/api/products/${productId}`, { method: 'DELETE' })
      router.push('/admin/products')
    } catch {
      setErrors({ submit: 'Failed to delete product.' })
      setDeleting(false)
    }
  }

  const inputClass = 'w-full px-3 py-2.5 text-sm border border-boutiq-gray15 rounded-lg bg-white text-boutiq-black placeholder:text-boutiq-gray30 focus:outline-none focus:ring-2 focus:ring-boutiq-black/10 focus:border-boutiq-gray30 transition'
  const labelClass = 'block text-xs font-semibold text-boutiq-gray60 uppercase tracking-wider mb-1.5'
  const errorClass = 'text-xs text-red-500 mt-1'

  if (loading) {
    return (
      <div className="p-6 lg:p-8 max-w-4xl mx-auto font-urbanist">
        <div className="h-6 w-48 bg-boutiq-gray8 rounded animate-pulse mb-6" />
        <div className="h-8 w-64 bg-boutiq-gray8 rounded animate-pulse mb-8" />
        <div className="space-y-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-12 bg-boutiq-gray8 rounded-lg animate-pulse" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 lg:p-8 font-urbanist max-w-4xl mx-auto">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm mb-6" aria-label="Breadcrumb">
        <Link href="/admin" className="text-boutiq-gray60 hover:text-boutiq-black transition-colors">Admin</Link>
        <span className="text-boutiq-gray30">/</span>
        <Link href="/admin/products" className="text-boutiq-gray60 hover:text-boutiq-black transition-colors">Products</Link>
        <span className="text-boutiq-gray30">/</span>
        <span className="text-boutiq-black font-medium truncate max-w-[200px]">{productName}</span>
      </nav>

      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-boutiq-black tracking-tight truncate">{productName}</h1>
      </div>

      {errors.fetch && (
        <div className="mb-4 px-4 py-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
          {errors.fetch}
        </div>
      )}
      {successMsg && (
        <div className="mb-4 px-4 py-3 rounded-lg bg-green-50 border border-green-200 text-green-700 text-sm font-medium">
          {successMsg}
        </div>
      )}
      {errors.submit && (
        <div className="mb-4 px-4 py-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
          {errors.submit}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        {/* Images */}
        <SectionDivider title="Images" />
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            'relative border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors',
            dragging ? 'border-boutiq-black bg-boutiq-gray5' : 'border-boutiq-gray15 hover:border-boutiq-gray30 hover:bg-boutiq-gray5'
          )}
          role="button"
          tabIndex={0}
          aria-label="Upload more images"
          onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click() }}
        >
          <input ref={fileInputRef} type="file" multiple accept="image/*" className="hidden" onChange={e => e.target.files && handleFiles(e.target.files)} />
          <svg className="w-7 h-7 text-boutiq-gray30 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
          </svg>
          <p className="text-sm font-medium text-boutiq-black">Drop images here or click to add more</p>
          <p className="text-xs text-boutiq-gray60 mt-1">PNG, JPG, WebP up to 10MB</p>
        </div>

        {images.length > 0 && (
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 mt-4">
            {images.map((img, i) => (
              <div key={i} className="relative group aspect-square rounded-lg overflow-hidden bg-boutiq-gray5 border border-boutiq-gray8">
                <Image src={img.url} alt={`Product image ${i + 1}`} fill className="object-cover" sizes="120px" />
                {img.uploading && (
                  <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-boutiq-black border-t-transparent rounded-full animate-spin" />
                  </div>
                )}
                {img.error && (
                  <div className="absolute inset-0 bg-red-500/20 flex items-center justify-center">
                    <span className="text-xs text-red-700 font-medium">Error</span>
                  </div>
                )}
                {i === 0 && !img.uploading && (
                  <span className="absolute top-1 left-1 text-[10px] bg-boutiq-black text-white px-1.5 py-0.5 rounded font-semibold">Cover</span>
                )}
                <div className="absolute inset-0 bg-boutiq-black/0 group-hover:bg-boutiq-black/40 transition-colors flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100">
                  <button type="button" onClick={() => moveImage(i, i - 1)} disabled={i === 0} className="w-6 h-6 bg-white rounded flex items-center justify-center disabled:opacity-30" aria-label="Move left">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" /></svg>
                  </button>
                  <button type="button" onClick={() => removeImage(i)} className="w-6 h-6 bg-red-500 rounded flex items-center justify-center" aria-label="Remove image">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" /></svg>
                  </button>
                  <button type="button" onClick={() => moveImage(i, i + 1)} disabled={i === images.length - 1} className="w-6 h-6 bg-white rounded flex items-center justify-center disabled:opacity-30" aria-label="Move right">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" /></svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Basic Info */}
        <SectionDivider title="Basic Info" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="name">Product Name <span className="text-red-500">*</span></label>
            <input id="name" type="text" value={name} onChange={e => handleNameChange(e.target.value)} placeholder="e.g. Aviator Classic" className={cn(inputClass, errors.name && 'border-red-300 focus:ring-red-200')} />
            {errors.name && <p className={errorClass}>{errors.name}</p>}
          </div>
          <div>
            <label className={labelClass} htmlFor="slug">Slug <span className="text-red-500">*</span></label>
            <input id="slug" type="text" value={slug} onChange={e => { setSlugManuallyEdited(true); setSlug(slugify(e.target.value)) }} placeholder="aviator-classic" className={cn(inputClass, errors.slug && 'border-red-300 focus:ring-red-200')} />
            {errors.slug && <p className={errorClass}>{errors.slug}</p>}
          </div>
          <div>
            <label className={labelClass} htmlFor="category">Category <span className="text-red-500">*</span></label>
            <select id="category" value={category} onChange={e => setCategory(e.target.value)} className={inputClass}>
              {CATEGORIES.map(c => (
                <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1).replace(/-/g, ' ')}</option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="description">Description</label>
            <textarea id="description" value={description} onChange={e => setDescription(e.target.value)} rows={4} placeholder="Describe the product…" className={cn(inputClass, 'resize-none')} />
          </div>
        </div>

        {/* Pricing */}
        <SectionDivider title="Pricing & Stock" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className={labelClass} htmlFor="price">Price (USD) <span className="text-red-500">*</span></label>
            <input id="price" type="number" min="0" step="0.01" value={price} onChange={e => setPrice(e.target.value)} placeholder="0.00" className={cn(inputClass, errors.price && 'border-red-300 focus:ring-red-200')} />
            {errors.price && <p className={errorClass}>{errors.price}</p>}
          </div>
          <div>
            <label className={labelClass} htmlFor="salePrice">Sale Price (USD)</label>
            <input id="salePrice" type="number" min="0" step="0.01" value={salePrice} onChange={e => setSalePrice(e.target.value)} placeholder="Optional" className={cn(inputClass, errors.salePrice && 'border-red-300 focus:ring-red-200')} />
            {errors.salePrice && <p className={errorClass}>{errors.salePrice}</p>}
          </div>
          <div>
            <label className={labelClass} htmlFor="stock">Stock <span className="text-red-500">*</span></label>
            <input id="stock" type="number" min="0" value={stock} onChange={e => setStock(e.target.value)} placeholder="0" className={cn(inputClass, errors.stock && 'border-red-300 focus:ring-red-200')} />
            {errors.stock && <p className={errorClass}>{errors.stock}</p>}
          </div>
        </div>

        {/* Flags */}
        <SectionDivider title="Visibility & Flags" />
        <div className="bg-boutiq-gray5 rounded-xl p-4 space-y-4">
          <Toggle checked={isActive} onChange={setIsActive} label="Active" description="Product is visible in the store" />
          <div className="h-px bg-boutiq-gray8" />
          <Toggle checked={isNew} onChange={setIsNew} label="Mark as New" description="Shows a 'New' badge on the product" />
          <div className="h-px bg-boutiq-gray8" />
          <Toggle checked={isSale} onChange={setIsSale} label="Mark as Sale" description="Shows a 'Sale' badge on the product" />
        </div>

        {/* Features */}
        <SectionDivider title="Features" />
        <div className="space-y-2">
          {features.map((feature, i) => (
            <div key={i} className="flex items-center gap-2">
              <input type="text" value={feature} onChange={e => updateFeature(i, e.target.value)} placeholder={`Feature ${i + 1}`} className={inputClass} />
              <button type="button" onClick={() => removeFeature(i)} disabled={features.length === 1} className="w-9 h-9 flex items-center justify-center border border-boutiq-gray15 rounded-lg text-boutiq-gray60 hover:text-red-600 hover:border-red-200 transition-colors disabled:opacity-30 flex-shrink-0" aria-label="Remove feature">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" /></svg>
              </button>
            </div>
          ))}
          <button type="button" onClick={addFeature} className="mt-1 text-sm font-medium text-boutiq-black hover:text-boutiq-gray60 transition-colors flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
            Add Feature
          </button>
        </div>

        {/* Sizes */}
        <SectionDivider title="Size Guide" />
        <div className="bg-white border border-boutiq-gray8 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-boutiq-gray5 border-b border-boutiq-gray8">
                {['Size', 'Lens Width (mm)', 'Bridge Width (mm)', 'Temple Length (mm)'].map(h => (
                  <th key={h} className="px-4 py-2.5 text-left text-xs font-semibold text-boutiq-gray60 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sizes.map((s, i) => (
                <tr key={s.size} className="border-b border-boutiq-gray8 last:border-0">
                  <td className="px-4 py-2"><span className="font-semibold text-boutiq-black">{s.size}</span></td>
                  {(['lensWidth', 'bridgeWidth', 'templeLength'] as (keyof ProductSize)[]).map(field => (
                    <td key={field} className="px-4 py-2">
                      <input type="text" value={s[field]} onChange={e => updateSize(i, field, e.target.value)} className="w-24 px-2 py-1 text-sm border border-boutiq-gray15 rounded-md focus:outline-none focus:ring-2 focus:ring-boutiq-black/10 focus:border-boutiq-gray30 text-boutiq-black bg-white tabular-nums" />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-boutiq-gray8">
          <Link href="/admin/products" className="text-sm font-medium text-boutiq-gray60 hover:text-boutiq-black transition-colors">Cancel</Link>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 bg-boutiq-black text-white text-sm font-semibold px-6 py-2.5 rounded-lg hover:bg-boutiq-hover transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
            {submitting ? 'Saving…' : 'Save Changes'}
          </button>
        </div>

        {/* Danger Zone */}
        <div className="mt-10 border border-red-200 rounded-xl p-5 bg-red-50">
          <h3 className="text-sm font-semibold text-red-700 mb-1">Danger Zone</h3>
          <p className="text-xs text-red-600 mb-4">
            Once you delete this product, there is no going back. All associated data will be permanently removed.
          </p>
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="inline-flex items-center gap-2 bg-red-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {deleting && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
            {deleting ? 'Deleting…' : 'Delete Product'}
          </button>
        </div>
      </form>
    </div>
  )
}
