import { defineConfig } from "vite";
import { resolve } from "node:path";

// 各ステップのHTMLをビルド対象にします。まずは読み飛ばして大丈夫です。
export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                step01: resolve(import.meta.dirname, "step01-one-view/index.html"),
                step02: resolve(import.meta.dirname, "step02-navigation/index.html"),
                step03: resolve(import.meta.dirname, "step03-subview/index.html"),
                step04: resolve(import.meta.dirname, "step04-two-panes/index.html"),
                step05: resolve(import.meta.dirname, "step05-four-panes/index.html"),
                step06: resolve(import.meta.dirname, "step06-split-views/index.html"),
                step07: resolve(import.meta.dirname, "step07-repository/index.html"),
                step08: resolve(import.meta.dirname, "step08-service-domain/index.html"),
                step09: resolve(import.meta.dirname, "step09-edit-dialog/index.html")
            }
        }
    }
});
