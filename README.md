Luxe Essentials — generated scaffold

How to run locally:
  - Double-click run-site.bat (recommended) OR
  - In PowerShell: .\run-site.ps1
  - Or open CMD and run: npx http-server -c-1 . -p 8080

Open: http://localhost:8080

Deployment (Vercel):
  - Push repo to GitHub and import into Vercel
  - Add environment variables:
      STRIPE_SECRET_KEY
      STRIPE_PUBLISHABLE_KEY
      STRIPE_WEBHOOK_SECRET
      FIREBASE_SERVICE_ACCOUNT_BASE64 (if using server-side Firestore)
  - Enable Firebase Auth providers (Email, Google, Facebook if desired)

Notes:
  - Replace Firebase client config in assets/js/auth-client.html if using a different Firebase project.
  - Admin email for reviews approval: Essentialsluxe26@gmail.com
