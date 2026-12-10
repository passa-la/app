export const message = (city: string) => {
    const name = city.trim()
    return name ? `Oi! Quero o passa lá? em ${name}.` : null
}
