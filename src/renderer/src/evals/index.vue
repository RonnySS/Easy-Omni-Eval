<script setup lang="ts">
import { ref } from 'vue'
import { message, UploadProps } from 'ant-design-vue'

type RowData = Record<string, string>

const dataSource = ref<RowData[]>([{ key: '0' }])
const columns = ref<{ key: string; title: string; dataIndex: string }[]>([
  { key: 'prompt', dataIndex: 'prompt', title: '提示词' },
  { key: 'reference', dataIndex: 'reference', title: '参考图' },
  { key: 'result', dataIndex: 'result', title: '结果图' }
])

function addColumn() {
  const index = columns.value.length + 1
  const key = `col_${index}`
  columns.value.push({ key, dataIndex: key, title: `列 ${index}` })
  for (const row of dataSource.value) row[key] = row[key] ?? ''
}

function startTask() {
  message.success('开始任务')
}

function ensureRowCount(count: number) {
  while (dataSource.value.length < count) {
    dataSource.value.push({ key: `${dataSource.value.length}` })
  }
}

async function handleImport(file: File, colKey: string) {
  const text = await file.text()
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0)

  if (lines.length === 0) {
    message.warning('文件为空')
    return false
  }

  ensureRowCount(lines.length)
  lines.forEach((val, i) => {
    const row = (dataSource.value[i] = dataSource.value[i] || { key: `${i}` })
    row[colKey] = val
  })
  message.success(`已导入 ${lines.length} 条到 ${colKey}`)
  return false
}

const beforeUploadFactory = (colKey: string): UploadProps['beforeUpload'] => {
  return async (file) => handleImport(file as File, colKey)
}
</script>

<template>
  <div style="padding: 24px">
    <div style="display: flex; justify-content: space-between; margin-bottom: 16px">
      <a-button type="dashed" @click="addColumn">增加列数</a-button>
      <a-button type="primary" @click="startTask">开始任务</a-button>
    </div>

    <a-table :data-source="dataSource" :columns="columns" row-key="key" :pagination="false" :scroll="{ x: true, y: 520 }">
      <template #headerCell="{ column }">
        <div style="display: flex; align-items: center; gap: 8px">
          <span>{{ column.title }}</span>
          <a-upload :before-upload="beforeUploadFactory(column.key)" :show-upload-list="false" accept=".txt">
            <a-button size="small">导入</a-button>
          </a-upload>
        </div>
      </template>

      <template #bodyCell="{ column, record }">
        <a-input v-if="column && column.key" v-model:value="record[column.key]" />
      </template>
      
    </a-table>
  </div>
</template>


