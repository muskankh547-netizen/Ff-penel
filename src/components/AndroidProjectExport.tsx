import React, { useState } from 'react';
import { soundManager } from '../utils/audio';
import { Code, FileText, Download, Copy, Check, Terminal, Cpu } from 'lucide-react';

interface AndroidProjectExportProps {
  soundEnabled: boolean;
}

export const AndroidProjectExport: React.FC<AndroidProjectExportProps> = ({ soundEnabled }) => {
  const [selectedFile, setSelectedFile] = useState<'build.gradle.kts' | 'MainActivity.kt' | 'AndroidManifest.xml' | 'Theme.kt'>('MainActivity.kt');
  const [copied, setCopied] = useState(false);

  const files = {
    'MainActivity.kt': `package com.ff.gamingpanel

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import com.ff.gamingpanel.ui.theme.FFGamingPanelTheme
import com.ff.gamingpanel.ui.screens.DashboardScreen

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            FFGamingPanelTheme {
                Surface(
                    modifier = Modifier.fillMaxSize(),
                    color = MaterialTheme.colorScheme.background
                ) {
                    DashboardScreen()
                }
            }
        }
    }
}`,
    'build.gradle.kts': `plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.android)
}

android {
    namespace = "com.ff.gamingpanel"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.ff.gamingpanel"
        minSdk = 24
        targetSdk = 34
        versionCode = 1
        versionName = "1.0.0"

        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
        vectorDrawables {
            useSupportLibrary = true
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
    buildFeatures {
        compose = true
    }
    composeOptions {
        kotlinCompilerExtensionVersion = "1.5.8"
    }
}

dependencies {
    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.lifecycle.runtime.ktx)
    implementation(libs.androidx.activity.compose)
    implementation(platform(libs.androidx.compose.bom))
    implementation(libs.androidx.ui)
    implementation(libs.androidx.ui.graphics)
    implementation(libs.androidx.ui.tooling.preview)
    implementation(libs.androidx.material3)
}`,
    'AndroidManifest.xml': `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">

    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.VIBRATE" />

    <application
        android:allowBackup="true"
        android:dataExtractionRules="@xml/data_extraction_rules"
        android:fullBackupContent="@xml/backup_rules"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/Theme.FFGamingPanel">
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:theme="@style/Theme.FFGamingPanel">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>

</manifest>`,
    'Theme.kt': `package com.ff.gamingpanel.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

private val DarkColorScheme = darkColorScheme(
    primary = Color(0xFF00F0FF),
    secondary = Color(0xFF38BDF8),
    tertiary = Color(0xFF60A5FA),
    background = Color(0xFF030712),
    surface = Color(0xFF0B192C),
    onPrimary = Color(0xFF030712),
    onSurface = Color(0xFFFFFFFF),
)

@Composable
fun FFGamingPanelTheme(
    content: @Composable () -> Unit
) {
    MaterialTheme(
        colorScheme = DarkColorScheme,
        content = content
    )
}`
  };

  const handleCopyCode = () => {
    soundManager.playSuccess(soundEnabled);
    navigator.clipboard.writeText(files[selectedFile]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-950 via-slate-900 to-cyan-950 p-6 border border-cyan-500/30 shadow-[0_0_25px_rgba(0,240,255,0.15)]">
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold tracking-wider uppercase mb-1">
              <Cpu className="w-4 h-4" /> Native Android Studio Project
            </div>
            <h2 className="text-2xl font-black text-white tracking-wide">
              Kotlin & Jetpack Compose Source Code
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-xl">
              Complete production-ready Android source files and build configuration for generating your installable APK.
            </p>
          </div>
          <button
            onClick={handleCopyCode}
            className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-4 py-2.5 rounded-xl font-bold text-xs shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied File Content!' : 'Copy Current File'}
          </button>
        </div>
      </div>

      {/* File Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {(Object.keys(files) as Array<keyof typeof files>).map((fileName) => (
          <button
            key={fileName}
            onClick={() => { soundManager.playClick(soundEnabled); setSelectedFile(fileName); }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border flex items-center gap-2 ${
              selectedFile === fileName
                ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.3)]'
                : 'bg-slate-900/60 text-slate-300 border-slate-800 hover:border-slate-700'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            {fileName}
          </button>
        ))}
      </div>

      {/* Code Viewer */}
      <div className="bg-[#030712] rounded-2xl border border-cyan-500/30 overflow-hidden shadow-2xl">
        <div className="bg-slate-900/90 px-4 py-3 border-b border-cyan-500/20 flex items-center justify-between">
          <span className="text-xs font-mono text-cyan-400 font-bold flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5" /> /app/src/main/java/{selectedFile}
          </span>
          <span className="text-[10px] text-slate-400 font-mono">Kotlin / Gradle</span>
        </div>
        <pre className="p-5 text-xs font-mono text-cyan-200 overflow-x-auto max-h-[450px] leading-relaxed">
          <code>{files[selectedFile]}</code>
        </pre>
      </div>

      {/* APK Generation Instructions */}
      <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-cyan-500/20 p-6 space-y-4">
        <h3 className="text-white font-bold text-sm flex items-center gap-2">
          <Download className="w-4 h-4 text-cyan-400" /> Instructions for Generating Installable APK in Android Studio
        </h3>
        <ol className="list-decimal list-inside space-y-2 text-xs text-slate-300">
          <li>Open <strong className="text-white">Android Studio</strong> and select <strong className="text-white">New &gt; Import Project</strong> or create a new Empty Compose Activity project.</li>
          <li>Set project name to <strong className="text-cyan-400">FF Gaming Panel</strong> with package name <code className="bg-slate-950 px-1.5 py-0.5 rounded text-cyan-300">com.ff.gamingpanel</code>.</li>
          <li>Copy the source files above into your project directory structure (<code className="bg-slate-950 px-1.5 py-0.5 rounded text-cyan-300">MainActivity.kt</code>, <code className="bg-slate-950 px-1.5 py-0.5 rounded text-cyan-300">build.gradle.kts</code>, etc.).</li>
          <li>In Android Studio top menu, click <strong className="text-white">Build &gt; Build Bundle(s) / APK(s) &gt; Build APK(s)</strong>.</li>
          <li>Once compilation finishes, click <strong className="text-cyan-400">Locate</strong> to find your installable <code className="bg-slate-950 px-1.5 py-0.5 rounded text-cyan-300">app-debug.apk</code> file ready for Android installation!</li>
        </ol>
      </div>
    </div>
  );
};
