# Parallel Task Criteria

Mark tasks as parallelizable only when all are true:

1. No shared mutable files/components are modified.
2. No strict dependency exists between candidate tasks.
3. Integration risk is low and merge conflict probability is low.
4. Test and validation strategy remains independent per task.
