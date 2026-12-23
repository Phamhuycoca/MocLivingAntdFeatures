import RecordManagementPage from '@/shared/components/admin/RecordManagementPage'
import { statusOptions } from '../config'

export default function AuditManagementPage(){ return <RecordManagementPage moduleKey="audit" statusOptions={statusOptions}/> }
