<script setup lang="ts" name="todolist">
import { computed, nextTick, ref } from 'vue'

interface TodoItem {
  id: number
  text: string
  price: number[]
  done: boolean
}

type FilterType = 'all' | 'active' | 'completed'

const inputText = ref('')
const filter = ref<FilterType>('all')
const todos = ref<TodoItem[]>([
  { id: 1, text: '04号 中信银行', price: [1511.84], done: false },
  { id: 2, text: '07号 金条', price: [847.32], done: false },
  { id: 4, text: '10号 白条', price: [], done: false },
  { id: 5, text: '12号 滴滴', price: [1766], done: false },
  { id: 6, text: '13号 微粒贷', price: [1280.94], done: false },
  { id: 7, text: '13号 交通银行惠民贷', price: [738.38,433.80,369.19,1752.71], done: false },
  { id: 8, text: '14号 借呗', price: [6695.90], done: false },
  { id: 9, text: '14号 抖音', price: [844.78], done: false },
  { id: 10, text: '18号 美团', price: [956.51], done: false },
  { id: 11, text: '20号 花呗', price: [522.67], done: false },
  { id: 12, text: '24号 招商银行', price: [615.78,2091.69], done: false },
  { id: 13, text: '30号 金条', price: [13202,1396.25], done: false }
])

const total = {
  金条: 63730.3,
  滴滴: 15894.06,
  微粒贷: 13240.76,
  交通银行惠民贷: 31345.68,
  借呗: 27758.86,
  放心借: 6887.17,
  美团: 10000,
  招商银行: 19332.89
}
const totalSum = ref(0)
Object.values(total).forEach(value => {
  totalSum.value += value
})
console.log('不含利息', totalSum.value.toFixed(2))

// 过滤后的列表
const filteredTodos = computed(() => {
  switch (filter.value) {
    case 'active':
      return todos.value.filter((item) => !item.done)
    case 'completed':
      return todos.value.filter((item) => item.done)
    default:
      return todos.value
  }
})

// 未完成数量
const activeCount = computed(() => todos.value.filter((item) => !item.done).length)

// 是否全部完成
const allDone = computed({
  get: () => todos.value.length > 0 && activeCount.value === 0,
  set: (val: boolean) => {
    todos.value.forEach((item) => {
      item.done = val
    })
  }
})

// 新增待办
const addTodo = () => {
  const text = inputText.value.trim()
  if (!text) return
  // const reg = /\[\s*([\d\s,]+?)\s*\]/;
  const reg = /\[([\d.,]+)\]/;
  const res = text.match(reg)?.[1]?.replace(/\s/g, '').split(',').map(Number);
  console.log('text.match(reg)', text.match(reg))
  console.log('1111', text.match(reg)?.[1]?.replace(/\s/g, ''))
  console.log('2222', text.match(reg)?.[1]?.replace(/\s/g, '').split(','))
  console.log('3333', text.match(reg)?.[1]?.replace(/\s/g, '').split(',').map(Number))

  const match = /\[([\d]+)\]/;
  todos.value.unshift({
    id: Date.now(),
    text: text?.replace(match, ''),
    done: false,
    price: res||[0]
  })
  inputText.value = ''
}

const itemText = (item: any) => {
  return item.text?.replace(/\[([\d.,]+)\]/, '')
}

// 删除待办
const removeTodo = (id: number) => {
  todos.value = todos.value.filter((item) => item.id !== id)
}

// 正在编辑的待办 id 及其临时文本
const editingId = ref<number | null>(null)
const editingText = ref('')
const editInputRef = ref<HTMLInputElement>()

// 开始编辑（仅未完成事项可编辑）
const startEdit = (item: TodoItem) => {
  if (item.done) return
  editingId.value = item.id
  editingText.value = `${item.text}${JSON.stringify(item.price)}`
  console.log('==', editingText.value)
  nextTick(() => {
    editInputRef.value?.focus()
  })
}

// 保存编辑
const saveEdit = (item: TodoItem) => {
  if (editingId.value !== item.id) return
  const text = editingText.value.trim()
  console.log('==1', text)
  if (text) {

    const reg = /\[([\d.,]+)\]/ ///\[\s*([\d\s,]+?)\s*\]/;
    const res = text.match(reg)?.[1]?.replace(/\s/g, '').split(',').map(Number);

    const match = /\[([\d.,]+)\]/;
    item.text = text?.replace(match, '')
    item.price = res || [0]

    // item.text = text || ''
    editingId.value = null
  } else {
    // 内容为空则删除该待办
    removeTodo(item.id)
    editingId.value = null
  }
}

// 取消编辑
const cancelEdit = () => {
  editingId.value = null
  editingText.value = ''
}

// 计算价格
const itemPriceTotal = (list: number[]) => {
  return list.reduce((acc, price) => acc + price, 0)
}

const priceTotal = computed(() => {
  // 计算总价格 done等于true时不参与计算
  return (todos.value.reduce((acc, item) => acc + (item.done ? 0 : itemPriceTotal(item.price)), 0)).toFixed(2)
})

// 清除已完成
const clearCompleted = () => {
  todos.value = todos.value.filter((item) => !item.done)
}
</script>

<template>
  <div class="todolist">
    <h2 class="todolist-title">待办事项</h2>

    <div class="todolist-input">
      <el-input
        v-model="inputText"
        placeholder="添加一个待办事项，回车确认"
        clearable
        @keyup.enter="addTodo"
      />
      <el-button type="primary" @click="addTodo">添加</el-button>
    </div>

    <div class="todolist-toolbar">
      <el-checkbox v-model="allDone" :disabled="todos.length === 0">全选</el-checkbox>
      <el-radio-group v-model="filter" size="small">
        <el-radio-button value="all">全部</el-radio-button>
        <el-radio-button value="active">进行中</el-radio-button>
        <el-radio-button value="completed">已完成</el-radio-button>
      </el-radio-group>
    </div>

    <ul class="todolist-items">
      <li
        v-for="item in filteredTodos"
        :key="item.id"
        class="todolist-item"
        :class="{ 'is-done': item.done }"
      >
        <el-checkbox v-model="item.done" />
        <template v-if="editingId === item.id">
          <el-input
            ref="editInputRef"
            v-model="editingText"
            class="todolist-item-input"
            size="small"
            @keyup.enter="saveEdit(item)"
            @keyup.esc="cancelEdit"
            @blur="saveEdit(item)"
          />
          <el-button type="primary" link @click="saveEdit(item)">保存</el-button>
          <el-button type="info" link @click="cancelEdit">取消</el-button>
        </template>
        <template v-else>
          <div
            class="todolist-item-text"
            :class="{ 'is-editable': !item.done }"
            @dblclick="startEdit(item)"
          >
            {{ itemText(item) }}
            <span style="color: red;">{{ itemPriceTotal(item.price).toFixed(2) }}元</span>
          </div>
          
          <el-button
            v-if="!item.done"
            class="todolist-item-edit"
            type="primary"
            link
            @click="startEdit(item)"
          >
            编辑
          </el-button>
          <el-button
            class="todolist-item-delete"
            type="danger"
            link
            @click="removeTodo(item.id)"
          >
            删除
          </el-button>
        </template>
      </li>
      <li v-if="filteredTodos.length === 0" class="todolist-empty">暂无待办事项</li>
    </ul>
    <!-- 金额总计 -->
    <div class="todolist-footer">
      <span>金额总计 {{ priceTotal }}元</span>
    </div>
    <div class="todolist-footer">
      <span>剩余 {{ activeCount }} 项未完成</span>
      <el-button type="info" link @click="clearCompleted">清除已完成</el-button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.todolist {
  max-width: 560px;
  margin: 0 auto;
  padding: 24px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);

  &-title {
    margin: 0 0 16px;
    font-size: 20px;
    color: #333;
    text-align: center;
  }

  &-input {
    display: flex;
    gap: 8px;
    margin-bottom: 16px;
  }

  &-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
  }

  &-items {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  &-item {
    display: flex;
    align-items: center;
    padding: 10px 4px;
    border-bottom: 1px solid #f0f0f0;

    &-text {
      flex: 1;
      margin: 0 12px;
      font-size: 15px;
      color: #333;
      word-break: break-all;

      &.is-editable {
        cursor: text;
      }
    }

    &-input {
      flex: 1;
      margin: 0 12px;
      font-size: 15px;
      color: #333;
    }

    &-edit,
    &-delete {
      flex-shrink: 0;
    }

    &.is-done .todolist-item-text {
      color: #bbb;
      text-decoration: line-through;
    }
  }

  &-empty {
    padding: 24px 0;
    color: #999;
    text-align: center;
    list-style: none;
  }

  &-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 16px;
    font-size: 14px;
    color: #666;
  }
}
</style>
