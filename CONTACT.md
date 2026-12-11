# お問い合わせ
Next.js で起動します。npm ci → npm run build -- --webpack → npm start の順です。ルートの旧 index.html は使用しません。
未設定時は確認後にメールアプリを開き、利用者が送信します。宛先は src/app/page.tsx の id="direct" で変更します。
直接送信にはホスティング環境のサーバー用環境変数に SMTP_HOST（TLS 465）、SMTP_USER（送信元メールアドレス）、SMTP_PASS、CONTACT_TO（受信先）を設定して再ビルドします。認証情報はソースに記載しません。公開前に受信と返信先を確認してください。連投制限はサーバーのインスタンス単位です。
