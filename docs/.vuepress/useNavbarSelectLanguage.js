// Replaces the theme's language switch. The theme swaps only the language
// prefix (/en/configuration.html -> /de/configuration.html), but every
// language has its own page slugs, so look the page up in slugs.js instead.
import { useRoutePaths } from '@vuepress/helper/client'
import { useData } from '@theme/useData'
import { useMounted } from '@vueuse/core'
import { useRoute } from 'vuepress/client'
import { computed } from 'vue'
import { pageSlugs } from './slugs.js'

const prefixes = ['/', '/en/', '/de/']

const translatePath = (path, fromPrefix, toPrefix) => {
  const from = prefixes.indexOf(fromPrefix)
  const to = prefixes.indexOf(toPrefix)
  const rest = path.slice(fromPrefix.length)
  if (from < 0 || to < 0 || !rest.endsWith('.html')) return toPrefix + rest
  const slug = rest.slice(0, -'.html'.length)
  const row = pageSlugs.find((slugs) => slugs[from] === slug)
  return toPrefix + (row ? row[to] : slug) + '.html'
}

export const useNavbarSelectLanguage = () => {
  const route = useRoute()
  const routePaths = useRoutePaths()
  const { routeLocale, site, siteLocale, theme, themeLocale } = useData()
  const isMounted = useMounted()

  return computed(() => {
    const localePaths = Object.keys(site.value.locales)
    if (localePaths.length < 2) return []
    const currentPath = route.path
    const currentFullPath = route.fullPath

    return [
      {
        text: `${themeLocale.value.selectLanguageText}`,
        ariaLabel: `${themeLocale.value.selectLanguageAriaLabel ?? themeLocale.value.selectLanguageText}`,
        children: localePaths.map((targetLocalePath) => {
          const targetSiteLocale = site.value.locales?.[targetLocalePath] ?? {}
          const targetThemeLocale = theme.value.locales?.[targetLocalePath] ?? {}
          const targetLang = `${targetSiteLocale.lang}`
          const text = targetThemeLocale.selectLanguageName ?? targetLang

          if (targetLang === siteLocale.value.lang) {
            return {
              text,
              activeMatch: '.',
              link: isMounted.value ? currentFullPath : currentPath,
            }
          }

          const targetPath = translatePath(currentPath, routeLocale.value, targetLocalePath)
          const exists = routePaths.value.some((path) => path === targetPath)
          return {
            text,
            link: exists
              ? isMounted.value
                ? currentFullPath.replace(currentPath, targetPath)
                : targetPath
              : (targetThemeLocale.home ?? targetLocalePath),
          }
        }),
      },
    ]
  })
}
