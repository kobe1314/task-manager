import { useTasks } from '../hooks/useTasks';
import { Card } from '../components/ui/Card';
import { Spinner } from '../components/ui/Spinner';

export function Dashboard() {
  const { tasks, isLoading } = useTasks();

  const todoCount = tasks.filter((t) => t.status === 'todo').length;
  const inProgressCount = tasks.filter((t) => t.status === 'in-progress').length;
  const doneCount = tasks.filter((t) => t.status === 'done').length;

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Dashboard</h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Overview of your task progress</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-xl dark:bg-blue-900/50">
              📝
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{todoCount}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Todo</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-100 text-xl dark:bg-yellow-900/50">
              🔄
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{inProgressCount}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">In Progress</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-xl dark:bg-green-900/50">
              ✅
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{doneCount}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Done</p>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">Recent Tasks</h3>
        {tasks.length === 0 ? (
          <p className="text-sm text-gray-400 dark:text-gray-500">No tasks yet. Go to Tasks to create one.</p>
        ) : (
          <ul className="divide-y divide-gray-100 dark:divide-gray-700">
            {tasks.slice(0, 5).map((task) => (
              <li key={task.id} className="flex items-center justify-between py-2.5">
                <div className="flex items-center gap-3">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      task.status === 'todo'
                        ? 'bg-blue-500'
                        : task.status === 'in-progress'
                          ? 'bg-yellow-500'
                          : 'bg-green-500'
                    }`}
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{task.title}</span>
                </div>
                <span className="text-xs text-gray-400 dark:text-gray-500">
                  {new Date(task.createdAt).toLocaleDateString()}
                </span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
