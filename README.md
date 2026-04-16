# 🧬 Code DNA - Developer Skill Analyzer

Code DNA is a high-fidelity, data-driven web application designed to track developer productivity and algorithmically visualize skill growth vectors across UI/UX, Core Logic, Backend Services, Performance, and DevOps/Infra.

## 🚀 Key Features

* **Real-time Glassmorphic Dashboard**: A stunning UI designed using Tailwind CSS offering glowing highlights, animated skeletons, and completely responsive charts mapping live data.
* **Smart Data Visualizations**: Utilizing Recharts for detailed Skill Radars, 12-week Activity Heatmaps, and Cumulative Growth Area lines.
* **Automated Data Sync Engine**: 
  * **GitHub Sync**: Connect to your public GitHub profile to automatically import up to 30 recent commits classified securely into Logic/UI/Backend hours.
  * **LeetCode Mastery**: Scrape your LeetCode algorithmic progress and automatically multiply your Easy/Medium/Hard solutions into pure "Logic" hours based on customized heuristics.
  * **Manual Logging**: Quickly log one-off sessions or tutorial hours manually.
* **Identity Profiling**: Personalize your Code DNA signature name and default Git/DSA usernames synced securely directly to MongoDB.
* **Neural Sub-logging**: Fully fleshed out Data Deletion / Auditing API on your dashboard to instantly revert or delete fragments.

## 🛠️ Technology Stack
* **Framework**: Next.js 14 (App Router)
* **Design & Styling**: Tailwind CSS (Custom Color Hierarchy, `#0B0F19` background palette) + Lucide React Icons
* **Data Visualization**: Recharts (Dynamic React area layout)
* **Backend Platform**: MongoDB Atlas + Mongoose ORM
* **Data Models:** `Activity` (Metrics/Vectors) & `User` (Identity Routing)

## 📦 Local Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Configuration**
   Ensure you have a `.env.local` file running at the root containing your MongoDB Connection string:
   ```env
   MONGODB_URI=mongodb+srv://<USER>:<PASS>@cluster0.XXXXXX.mongodb.net/?appName=Cluster0
   ```

3. **Start the System**
   ```bash
   npm run dev
   ```

## 🌐 Deployment (Vercel)
The application compiles perfectly via `npm run build` and utilizes Next.js native API routing.
It can be freely hosted directly on [Vercel](https://vercel.com/):
1. Push this repository to GitHub.
2. Link the repository directly inside the Vercel dashboard.
3. Pass `MONGODB_URI` into Vercel's securely managed Environment variables section.
4. Deploy!
