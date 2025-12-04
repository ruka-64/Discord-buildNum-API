# Discord BuildNumber API

## これは何

Discord のビルド番号を取得するための API です。

## 仕組み

Discord が提供するアセットの中で、一部の JavaScript にはビルド番号が含まれています。ただ、人間の目で minify 済みのコードを確認しようとすると、とても辛いです。
幸いな事に buildNumber には minify が施されていないので、大量のアセットの中から`buildNumber`のキーが含まれている項目を探し出して抽出します。

非常にシンプルですが、Discord が何か改悪を加えない限り一生使える手法です。

## 使う

1. このリポジトリをフォーク
2. https://console.deno.com/ へアクセス
3. New App を選択
4. フォークしたリポジトリを選択
5. Enjoy
