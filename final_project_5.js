#!/usr/bin/env node

/**
 * Blockchain eGov Application Launcher
 * Run with: node run.js
 */

import { spawn, exec } from "child_process";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import http from "http"; // ✅ use import instead of require

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectDir = __dirname;

const npmCmd = process.platform === "win32" ? "npm.cmd" : "npm";

// Wait for server to be ready
function waitForServer(port, maxAttempts = 30) {
  return new Promise((resolve) => {
    let attempts = 0;
    const interval = setInterval(() => {
      attempts++;
      const req = http.get(`http://localhost:${port}`, () => {
        clearInterval(interval);
        resolve(true);
      });
      req.on("error", () => {
        if (attempts >= maxAttempts) {
          clearInterval(interval);
          resolve(false); // Timeout, but proceed anyway
        }
      });
    }, 500);
  });
}

async function main() {
  try {
    console.log("========================================");
    console.log("🚀 Blockchain eGov Application Launcher");
    console.log("========================================\n");

    // Check if node_modules exists
    const nodeModulesPath = path.join(projectDir, "node_modules");
    if (!fs.existsSync(nodeModulesPath)) {
      console.log("📦 Installing dependencies...");
      console.log("   This may take a minute...\n");

      await new Promise((resolve, reject) => {
        const installProc = spawn(npmCmd, ["install"], {
          cwd: projectDir,
          stdio: "inherit",
          shell: true,
        });

        installProc.on("close", (code) => {
          if (code === 0) {
            console.log("\n✅ Dependencies installed successfully!\n");
            resolve();
          } else {
            reject(new Error(`npm install failed with code ${code}`));
          }
        });

        installProc.on("error", (err) => {
          reject(err);
        });
      });
    } else {
      console.log("✅ Dependencies already installed\n");
    }

    console.log("🚀 Starting Vite development server...");
    console.log("   Compiling project...\n");

    // Start the dev server
    const devProc = spawn(npmCmd, ["run", "dev"], {
      cwd: projectDir,
      stdio: "inherit",
      shell: true,
      detached: false,
    });

    // Handle process exit
    devProc.on("close", (code) => {
      if (code !== 0) {
        console.error(`\n❌ Development server exited with code ${code}`);
      }
      process.exit(code || 0);
    });

    devProc.on("error", (err) => {
      console.error("\n❌ Failed to start development server:", err.message);
      process.exit(1);
    });

    // Wait a bit for server to start, then open browser
    setTimeout(() => {
      const defaultPort = 5173;

      console.log(`\n📱 Opening browser at http://localhost:${defaultPort}...\n`);
      console.log("========================================");
      console.log("✅ Application is ready!");
      console.log("📧 Frontend: http://localhost:5173");
      console.log("🔧 Backend:  http://localhost:4000");
      console.log("========================================");
      console.log("Press Ctrl+C to stop\n");

      // Try to open browser
      if (process.platform === "win32") {
        exec(`start http://localhost:${defaultPort}`, handleBrowserError);
      } else if (process.platform === "darwin") {
        exec(`open http://localhost:${defaultPort}`, handleBrowserError);
      } else {
        exec(`xdg-open http://localhost:${defaultPort}`, handleBrowserError);
      }
    }, 3000);

  } catch (error) {
    console.error("\n❌ Error:", error.message);
    console.error("\nTroubleshooting:");
    console.error("  1. Make sure Node.js is installed: node --version");
    console.error("  2. Check internet connection for npm packages");
    console.error("  3. Delete node_modules and try again:");
    console.error("     rmdir node_modules /s /q  (Windows)");
    console.error("     rm -rf node_modules  (Mac/Linux)");
    process.exit(1);
  }
}

function handleBrowserError(error) {
  if (error) {
    console.log(`⚠️  Browser not opened automatically`);
    console.log(`   Please visit: http://localhost:5173\n`);
  }
}

main();
