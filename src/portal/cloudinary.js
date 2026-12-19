// Uploads to Cloudinary if env vars are set (.env); otherwise returns a local preview so the demo still works.
export async function uploadImage(file) {
  const cloud = import.meta.env.VITE_CLOUDINARY_CLOUD
  const preset = import.meta.env.VITE_CLOUDINARY_PRESET
  if (cloud && preset) {
    const body = new FormData()
    body.append('file', file)
    body.append('upload_preset', preset)
    const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, { method: 'POST', body })
    if (!res.ok) throw new Error('Cloudinary upload failed')
    return (await res.json()).secure_url
  }
  return new Promise((resolve) => { const r = new FileReader(); r.onload = () => resolve(r.result); r.readAsDataURL(file) })
}
