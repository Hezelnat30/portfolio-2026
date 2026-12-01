export default function isExternal(href: string) {
  return href.startsWith('http')
}
