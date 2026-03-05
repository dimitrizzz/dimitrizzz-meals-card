
export {}

declare module 'vue' {
  export interface GlobalComponents {
    Badge: typeof import('./src/components/Badge.vue')['default']
    Buttons: typeof import('./src/components/Buttons.vue')['default']
    DataTable: typeof import('./src/components/DataTable.vue')['default']
    FileUploadExample: typeof import('./src/components/FileUploadExample.vue')['default']
    Input: typeof import('./src/components/Input.vue')['default']
    Sidebar: typeof import('./src/components/Sidebar.vue')['default']
  }
}
