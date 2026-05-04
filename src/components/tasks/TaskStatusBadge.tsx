import type { TaskStatus } from '../../types';
import { Badge } from '../ui/Badge';

const statusConfig: Record<TaskStatus, { label: string; variant: 'blue' | 'yellow' | 'green' }> = {
  'todo': { label: 'Todo', variant: 'blue' },
  'in-progress': { label: 'In Progress', variant: 'yellow' },
  'done': { label: 'Done', variant: 'green' },
};

interface Props {
  status: TaskStatus;
}

export function TaskStatusBadge({ status }: Props) {
  const config = statusConfig[status];
  return <Badge variant={config.variant}>{config.label}</Badge>;
}
