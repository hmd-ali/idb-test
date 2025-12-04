import { Collection, idb } from "async-idb-orm"

type Task = {
  id: number
  title: string
}

export default defineNuxtPlugin(() => {
  const tasks = Collection.create<Task, Pick<Task, 'title'>>().withTransformers({
    create: (dto) => ({
      ...dto,
      id: Date.now(),
    })
  })

  const db = idb('my-db', {
    schema: {tasks},
    version: 1
  })
  return {
    provide: {
      db
    }
  }
})