# 🚀 Quick Start Guide - E-Wallet Frontend

## Prerequisites

- ✅ Node.js 18+ installed
- ✅ Backend running on `http://localhost:8080`
- ✅ VS Code (recommended)

## Installation & Setup

### 1. Install Dependencies
```bash
cd "D:\PhonePe Clone\frontend"
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The app will be available at: **http://localhost:3000**

## 🎨 Features Available

### 1. Dark Mode Toggle
- Click the **Sun/Moon icon** in the top-right navbar
- Choose: Light, Dark, or System theme
- Theme persists across sessions

### 2. User Registration
**URL:** `/register`

Test with sample data:
```json
{
  "name": "John Doe",
  "phoneNumber": "9876543210",
  "upiId": "john@upi",
  "pin": "1234",
  "confirmPin": "1234"
}
```

### 3. User Login
**URL:** `/login`

```json
{
  "phoneNumber": "9876543210",
  "pin": "1234"
}
```

### 4. Dashboard
**URL:** `/dashboard`

Features:
- View wallet balance
- Quick actions (Add Money, Send Money)
- Activity charts
- Recent transactions

### 5. Add Money
**URL:** `/wallet`

- Enter amount (₹1 - ₹1,00,000)
- Instant balance update
- Success notification

### 6. Send Money
**URL:** `/transactions/send`

- Enter receiver UPI ID
- Enter amount
- View recent recipients
- Instant transfer

### 7. Transaction History
**URL:** `/transactions/history`

- View all transactions
- Filter by type (All/Sent/Received)
- Search by UPI ID
- Transaction statistics

### 8. Profile
**URL:** `/profile`

- View user details
- UPI ID information
- Account settings

## 🧪 Testing Flow

### Complete End-to-End Test

#### Step 1: Register User 1
```
1. Navigate to: http://localhost:3000/register
2. Fill form:
   - Name: John Doe
   - Phone: 9876543210
   - UPI ID: john@upi
   - PIN: 1234
   - Confirm PIN: 1234
3. Click "Create Account"
4. ✅ Verify redirect to dashboard
```

#### Step 2: Check Initial Balance
```
5. On Dashboard, verify balance = ₹0
6. Note the UPI ID displayed: john@upi
```

#### Step 3: Add Money
```
7. Click "Add Money" or navigate to Wallet page
8. Enter amount: 5000
9. Click "Add Money"
10. ✅ Verify success toast
11. ✅ Verify balance = ₹5,000
```

#### Step 4: Register User 2 (In Incognito/New Browser)
```
12. Open new incognito window
13. Register User 2:
    - Name: Jane Smith
    - Phone: 9876543211
    - UPI ID: jane@upi
    - PIN: 5678
14. ✅ Verify User 2 dashboard shows ₹0
```

#### Step 5: Send Money (User 1 → User 2)
```
15. Go back to User 1 session
16. Navigate to Send Money
17. Fill form:
    - Receiver UPI: jane@upi
    - Amount: 1000
18. Click "Send Money"
19. ✅ Verify success toast
20. ✅ Verify balance = ₹4,000
```

#### Step 6: Verify Receiver (User 2)
```
21. Go to User 2 session
22. Refresh dashboard
23. ✅ Verify balance = ₹1,000
```

#### Step 7: Check Transaction History
```
24. User 1: Go to Transaction History
25. ✅ Verify transaction appears (Sent ₹1000 to jane@upi)
26. User 2: Go to Transaction History
27. ✅ Verify transaction appears (Received ₹1000 from john@upi)
```

#### Step 8: Test Dark Mode
```
28. Click theme toggle (Sun/Moon icon)
29. Select "Dark"
30. ✅ Verify all pages render correctly in dark mode
31. Select "Light"
32. ✅ Verify theme switches back
```

## 🎯 Sample Test Data

### User 1 - John Doe
```json
{
  "name": "John Doe",
  "phoneNumber": "9876543210",
  "upiId": "john@upi",
  "pin": "1234"
}
```

### User 2 - Jane Smith
```json
{
  "name": "Jane Smith",
  "phoneNumber": "9876543211",
  "upiId": "jane@upi",
  "pin": "5678"
}
```

### User 3 - Mike Wilson
```json
{
  "name": "Mike Wilson",
  "phoneNumber": "9876543212",
  "upiId": "mike@upi",
  "pin": "9012"
}
```

## ⚠️ Common Issues & Solutions

### Issue 1: White Screen / App Not Loading
**Solution:**
```bash
# Clear cache and restart
rm -rf node_modules
npm install
npm run dev
```

### Issue 2: API Connection Failed
**Check:**
- Backend is running on `http://localhost:8080`
- Check browser console for CORS errors
- Verify backend allows `http://localhost:3000` origin

### Issue 3: Registration/Login Not Working
**Check:**
- Backend database is initialized
- Check Network tab for API response
- Verify request payload matches backend schema

### Issue 4: Dark Mode Not Persisting
**Solution:**
- Check browser localStorage
- Clear storage and try again
- Ensure theme toggle dropdown is working

## 🔧 Development Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type check
npm run type-check

# Lint code
npm run lint

# Format code
npm run format
```

## 📂 Project Structure

```
frontend/
├── src/
│   ├── api/                 # API clients
│   ├── components/          # React components
│   │   ├── aceternity/     # Special effects
│   │   ├── auth/           # Auth forms
│   │   ├── dashboard/      # Dashboard widgets
│   │   ├── layout/         # Layout components
│   │   ├── transactions/   # Transaction components
│   │   └── ui/             # shadcn/ui components
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utilities
│   ├── pages/              # Route pages
│   ├── providers/          # Context providers
│   ├── store/              # Zustand stores
│   ├── types/              # TypeScript types
│   ├── App.tsx             # Main app component
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── vite.config.ts
```

## 🎨 Theme Customization

### Changing Primary Color

Edit `src/index.css`:

```css
/* Light Mode */
:root {
  --primary: 142.1 76.2% 36.3%; /* Green */
}

/* Dark Mode */
.dark {
  --primary: 142.1 70.6% 45.3%; /* Lighter Green */
}
```

HSL Format: `hue saturation lightness`

### Adding New Color
```css
:root {
  --my-color: 220 90% 56%;
}

.dark {
  --my-color: 220 80% 66%;
}
```

Use in components:
```tsx
<div className="bg-[hsl(var(--my-color))]">
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

Output: `dist/` folder

### Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify
```bash
# Build
npm run build

# Drag and drop 'dist' folder to Netlify
```

### Environment Variables
Create `.env.production`:
```
VITE_API_BASE_URL=https://your-api-domain.com
VITE_API_TIMEOUT=30000
```

## 📊 Performance Tips

1. **Lazy Load Routes**: Already implemented ✅
2. **Code Splitting**: Automatic with Vite ✅
3. **Image Optimization**: Use WebP format
4. **Caching**: TanStack Query handles this ✅
5. **Bundle Analysis**:
   ```bash
   npm run build -- --mode analyze
   ```

## 🐛 Debugging

### React DevTools
- Install React DevTools extension
- Inspect component tree
- Check props and state

### TanStack Query DevTools
- Already included in dev mode
- Open with floating button
- Inspect query cache

### Network Debugging
```
1. Open DevTools (F12)
2. Go to Network tab
3. Filter: XHR/Fetch
4. Monitor API calls
```

## 💡 Pro Tips

### 1. Keyboard Shortcuts
- `Ctrl+K` - Quick search (if implemented)
- `Esc` - Close modals
- `Tab` - Navigate forms

### 2. Testing Different Themes
```typescript
// Force theme in code (for testing)
localStorage.setItem('ewallet-ui-theme', 'dark')
```

### 3. Mock API (if backend is down)
```typescript
// In src/api/axios-instance.ts
// Uncomment mock mode
const MOCK_MODE = true
```

## 📞 Need Help?

- 📖 Check [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)
- 🐛 Report issues on GitHub
- 💬 Ask questions in discussions

## ✅ Checklist Before Testing

- [ ] Backend is running
- [ ] Database is seeded
- [ ] Frontend dev server is running
- [ ] Browser console shows no errors
- [ ] API calls succeed (check Network tab)

---

**Happy Testing! 🎉**

The E-Wallet app is ready to use with all features implemented, dark mode support, and professional UI!
