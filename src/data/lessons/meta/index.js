// Per-lesson learning objectives, official documentation links and cross-links, kept apart from the
// lesson prose and keyed by course slug, then by the lesson's topic slug (the same key the prose uses).
//
//   objectives: 2-4 specific things the learner can do after the lesson (rendered as "What you will learn")
//   references: 1-3 links to official documentation for exactly this topic ({ label, url })
//   seeAlso:    links to related lessons ({ label, lessonId }); added to any seeAlso the lesson already has
//
// Every reference URL is checked by scripts/check-references.mjs (HTTP 200 and the #anchor exists).
import { springFrameworkMeta } from './spring-framework.js'
import { springBootMetaA } from './spring-boot-a.js'
import { springBootMetaB } from './spring-boot-b.js'
import { javaCoreMeta } from './java-core.js'
import { advancedJavaMeta } from './advanced-java.js'
import { pythonMeta } from './python.js'
import { htmlMeta, cssMeta, javascriptMeta, reactMeta } from './web.js'
import { databaseSqlMeta, postgresqlMeta, databaseDesignMeta } from './database.js'

export const LESSON_META = {
  'spring-framework': springFrameworkMeta,
  'spring-boot': { ...springBootMetaA, ...springBootMetaB },
  'java-core': javaCoreMeta,
  'advanced-java': advancedJavaMeta,
  python: pythonMeta,
  html: htmlMeta,
  css: cssMeta,
  javascript: javascriptMeta,
  react: reactMeta,
  'database-sql': databaseSqlMeta,
  postgresql: postgresqlMeta,
  'database-design': databaseDesignMeta,
}

export function withLessonMeta(courseSlug, slug, entry) {
  const meta = LESSON_META[courseSlug]?.[slug]
  if (!entry || !meta) return entry
  return {
    ...entry,
    objectives: meta.objectives || entry.objectives,
    references: meta.references || entry.references,
    seeAlso: [...(entry.seeAlso || []), ...(meta.seeAlso || []).filter((link) => !(entry.seeAlso || []).some((own) => own.lessonId === link.lessonId))],
  }
}
