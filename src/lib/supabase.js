import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabasePublicKey = import.meta.env.VITE_SUPABASE_ANON_KEY
  || import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

export const isSupabaseConfigured = Boolean(supabaseUrl && supabasePublicKey)
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabasePublicKey)
  : null

export async function fetchPortfolioContent() {
  if (!supabase) {
    return null
  }

  const { data, error } = await supabase
    .from('portfolio_content')
    .select('content')
    .eq('id', 'main')
    .maybeSingle()

  if (error) {
    throw error
  }

  return data?.content ?? null
}

export async function savePortfolioContent(content) {
  if (!supabase) {
    throw new Error('Supabase is not configured. Add the required VITE_SUPABASE environment variables.')
  }

  const { error } = await supabase
    .from('portfolio_content')
    .upsert({ id: 'main', content, updated_at: new Date().toISOString() })

  if (error) {
    throw error
  }
}

const imageExtensions = {
  'image/avif': 'avif',
  'image/gif': 'gif',
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
}

export async function uploadPortfolioImage(file, folder) {
  if (!supabase) {
    throw new Error('Supabase is not configured.')
  }
  if (!['blog', 'projects'].includes(folder)) {
    throw new Error('Choose a valid image destination.')
  }
  if (!imageExtensions[file.type]) {
    throw new Error('Choose a JPG, PNG, WebP, GIF, or AVIF image.')
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('Images must be 5 MB or smaller.')
  }

  const path = `${folder}/${crypto.randomUUID()}.${imageExtensions[file.type]}`
  const { error } = await supabase.storage
    .from('portfolio-media')
    .upload(path, file, { cacheControl: '3600', contentType: file.type, upsert: false })

  if (error) {
    throw error
  }

  const { data } = supabase.storage.from('portfolio-media').getPublicUrl(path)
  return { imagePath: path, imageUrl: data.publicUrl }
}

export async function removePortfolioImage(path) {
  if (!supabase || !path || !/^(blog|projects)\//.test(path)) {
    return
  }

  const { error } = await supabase.storage.from('portfolio-media').remove([path])
  if (error) {
    throw error
  }
}
