import type { Database } from '@/app/store/database.types'
import { dateNow,makeId } from '@/shared/utils/format'

export function audit(draft: Database, detail: string) {
  draft.modules.audit.unshift({
    id: makeId('LOG'), name: 'Quản trị viên', detail: detail + ' • ' + dateNow(), status: 'Thành công'
  })
}
