export const isArticleImage = (src) =>
  /^(?:\/media\/[a-f\d]{24}|https:\/\/res\.cloudinary\.com\/[\w-]+\/image\/upload\/[\w./%,-]+)$/.test(src || '')
