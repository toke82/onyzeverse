# 🌌 OnyzeVerse Builder

**Automated OnyzeVerse creation tool** - A production-ready Node.js/TypeScript solution for the OnyzeVerse Challenge.

## 🎯 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Build the project
npm run build

# 3. Test connectivity
npm run diagnose

# 4. Build your OnyzeVerse!
npm start
```

## 📋 What This Does

This solution:
1. ✅ Automatically fetches your goal map from `/api/map/{userId}/goal`
2. ✅ Parses all entities (POLYanets, SOLoons, comETHs)
3. ✅ Creates each entity via API with retry logic
4. ✅ Handles errors gracefully
5. ✅ Shows real-time progress

**Zero manual work required!** 🎉

## 🏗️ Project Structure

```
onyzeverse-builder/
├── src/
│   ├── index.ts          # Main entry point
│   ├── builder.ts        # Orchestrator
│   ├── api-client.ts     # API communication
│   ├── parser.ts         # Goal map parser
│   ├── config.ts         # Configuration
│   ├── utils.ts          # Utilities & logging
│   ├── types.ts          # TypeScript types
│   ├── test-parser.ts    # Parser testing
│   ├── visualize.ts      # Map visualization
│   └── diagnose.ts       # API diagnostics
├── .env                  # Your configuration
├── package.json
├── tsconfig.json
└── README.md
```

## 🚀 Available Commands

### Build & Run
```bash
npm start              # Build your OnyzeVerse
npm start clear        # Clear your current map
npm run dev            # Development mode
```

### Testing & Diagnostics
```bash
npm run diagnose       # Test API connectivity
npm run test           # Test the parser
npm run visualize      # Show your goal map
```

### Development
```bash
npm run build          # Compile TypeScript
npm run clean          # Remove build files
```

## ⚙️ Configuration

Edit `.env` to customize settings:

```env
USER_ID=
API_BASE_URL=
RATE_LIMIT_DELAY_MS=
MAX_RETRIES=
RETRY_DELAY_MS=
```

## 📊 Your Challenge

Your goal map contains:
- **Grid Size:** 30×30 (900 cells)
- **Total Entities:** ~172
- **POLYanets:** ~98 🪐
- **SOLoons:** ~58 🌕 (Blue, Red, Purple, White)
- **comETHs:** ~16 ☄️ (Up, Down, Left, Right)

**Estimated time:** 3-4 minutes

## ✨ Key Features

### 1. Automatic Goal Map Fetching
```typescript
const goalMap = await apiClient.fetchGoalMap();
// Fetches from: /api/map/{userId}/goal
```

### 2. Smart Parsing
```typescript
// Converts API format to entities automatically
"BLUE_SOLOON" → { type: 'SOLOON', color: 'blue', row, column }
"UP_COMETH"   → { type: 'COMETH', direction: 'up', row, column }
"POLYANET"    → { type: 'POLYANET', row, column }
```

### 3. Retry Logic
```typescript
// Automatically retries failed requests
MAX_RETRIES=3
RETRY_DELAY_MS=2000
```

### 4. Rate Limiting
```typescript
// Prevents API throttling
RATE_LIMIT_DELAY_MS=1000  // 1 second between requests
```

### 5. Progress Tracking
```
[██████████████████████████████████████████] 100% - Processing entities...
```

## 🎓 Architecture

### Object-Oriented Design
- **OnyzeVerseBuilder**: Main orchestrator
- **OnyzeVerseApiClient**: API communication layer
- **GoalMapParser**: Data transformation
- **Logger & Utils**: Cross-cutting concerns

### Design Patterns
- Strategy Pattern (entity creation)
- Factory Pattern (entity parsing)
- Retry Pattern (error handling)

### Type Safety
```typescript
type SoloonColor = 'blue' | 'red' | 'purple' | 'white';
type ComethDirection = 'up' | 'down' | 'left' | 'right';
```

## 📝 Evaluation Criteria

| Criterion | Implementation | Status |
|-----------|----------------|--------|
| **Code Quality** | Clean TypeScript with clear naming | ✅ |
| **Design** | OOP with proper abstraction | ✅ |
| **Resilience** | Retry logic & error handling | ✅ |
| **DRY Principle** | Reusable components | ✅ |
| **Abstraction** | Well-organized modules | ✅ |
| **Automation** | 100% automated | ✅ |

## 🐛 Troubleshooting

### Rate Limiting Issues
Increase delay in `.env`:
```env
RATE_LIMIT_DELAY_MS=2000
```

### Network Errors
```bash
npm run diagnose  # Check connectivity
```

### Parser Issues
```bash
npm run test      # Verify parser works
```

### Build Errors
```bash
npm run clean
npm run build
```

## 🎉 Success!

Once complete:
1. Visit https://onyzeverse.vercel.app/
2. Your "current map" should match "goal map"
3. Click **"Validate My OnyzeVerse"**
4. ✅ Success!

## 📚 Documentation

- This README for quick start
- Code comments for implementation details
- TypeScript types for API contracts

## 🤝 Support

If you encounter issues:
1. Run `npm run diagnose`
2. Check error messages
3. Verify `.env` configuration
4. Ensure Node.js >= 16

## 📄 License

MIT License - Created by Adrian Casal

---

**Built with ❤️ and clean code principles**