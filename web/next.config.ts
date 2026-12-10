import type { NextConfig } from 'next'

const config: NextConfig = {
    cacheComponents: true,
    partialPrefetching: true,
    transpilePackages: ['@passa-la/core', '@passa-la/hooks'],
}

export default config
