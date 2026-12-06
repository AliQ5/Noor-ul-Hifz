# نور الحفظ — Noor-ul-Hifz

> **Qur'an Memorization Student Monitoring, Batch Analytics & Daily Reporting System**

**Noor-ul-Hifz (نور الحفظ)** is an offline-first Windows desktop application designed to help Qur'an memorization institutes and Madaris manage daily student attendance, lateness, study batches, and recitation records in an organized, beautiful, and secure environment.

Powered by an embedded **React 19** single-page interface and **Tailwind CSS v4** inside Microsoft Edge WebView2, with an ultra-reliable local **SQLite** database.

Official Web Help & Support: [https://noorulhifz.netlify.app/](https://noorulhifz.netlify.app/)

---

## 📥 Releases & Downloads

| Version | Series | Status | Package | Download Link |
|:---|:---|:---|:---|:---|
| **V4.3 (Latest)** | *Basa'ir Final* | **★ Official Production Product** | Windows Setup ZIP | [Download V4.3](https://github.com/AliQ5/Noor-ul-Hifz_App/releases/download/Version_4.3/Noor-ul-Hifz-Setup-4.3.zip) |
| **V4.2.4** | *Basa'ir Ultra* | Test Release | Windows Setup ZIP | [Download V4.2.4 (Test)](https://github.com/AliQ5/Noor-ul-Hifz_App/releases/download/Version_4.2.4/Noor-ul-Hifz-Setup-4.2.4.zip) |
| **V4.2.3** | *Basa'ir Pro* | Test Release | Windows Setup ZIP | [Download V4.2.3 (Test)](https://github.com/AliQ5/Noor-ul-Hifz_App/releases/download/Version_4.2.3/Noor-ul-Hifz-Setup-4.2.3.zip) |
| **V4.2.2** | *Basa'ir* | Previous Production | Windows Setup ZIP | [Download V4.2.2](https://github.com/AliQ5/Noor-ul-Hifz_App/releases/download/Version_4.2.2/Noor-ul-Hifz-Setup-4.2.2.zip) |
| **V4.2.1** | *Basa'ir* | Beta Milestone | Windows Setup ZIP | [Download V4.2.1](https://github.com/AliQ5/Noor-ul-Hifz_App/releases/download/Version_4.2.1/Noor-ul-Hifz-Setup-4.2.1.zip) |
| **V4.2.0** | *Nizam* | Beta Milestone | Windows Setup ZIP | [Download V4.2.0](https://github.com/AliQ5/Noor-ul-Hifz_App/releases/download/Version_4.2/Noor-ul-Hifz-Setup-4.2.zip) |
| **V4.1.0** | *Hawiyyah* | Beta Milestone | Windows Setup ZIP | [Download V4.1.0](https://github.com/AliQ5/Noor-ul-Hifz_App/releases/download/Version_4.1/Noor-ul-Hifz-Setup-4.1.zip) |
| **V4.0.0** | *Itqan* | Milestone Release | Windows Setup ZIP | [Download V4.0.0](https://github.com/AliQ5/Noor-ul-Hifz_App/releases/download/Version_4/Noor-ul-Hifz-Setup-4.0.zip) |
| **V3.0** | *Muraja'ah* | Archived Release | Windows Setup ZIP | [Download V3.0](https://github.com/AliQ5/Noor-ul-Hifz_App/releases/download/Version_3/Noor-ul-Hifz-Setup-3.0.zip) |
| **V2.0** | *Initial* | Archived Release | Windows Setup ZIP | [Download V2.0](https://github.com/AliQ5/Noor-ul-Hifz_App/releases/download/Version_2/Noor-ul-Hifz-Setup-2.0.zip) |
| **V1.0** | *Prototype* | Initial Release | ZIP Archive | [Download V1.0](https://github.com/AliQ5/Noor-ul-Hifz_App/releases/download/Version_1/Noor-ul-Hifz_V1.zip) |

---

## 🚀 What's New in Official Production Release V4.3

- **Full Batch Filtration & Direct Excel Copy-Paste**:
  - Added complete timeframe filtration directly inside **Batches & Classes → Class Rosters** AND **Progress & Comparative Analytics**: filter by **All-Time**, **Today**, **Yesterday**, **Specific Date**, **Custom Date Range (From – To)**, **This Week**, **Month**, or **Year**, plus optional **Category Filter**.
  - Added one-click **Copy Full Table** and **Copy Values Only** buttons on the filtered Batch Roster (and **Copy Comparison (Excel)** on Comparative Analytics), preserving custom student ordering.
- **Interactive User Guide Book inside Settings**:
  - Dedicated **Guide Book** section under **Settings** featuring searchable, step-by-step instructions covering Initial Setup, Bulk Student Import Mapping, Custom Batch Ordering & Filters, Excel Copy-Paste Matrix, Daily Entry, Branded PDFs, and Offline Database Safety.
- **Complete Multi-Language Support (English, Arabic, Urdu, Simplified Chinese)**:
  - Live language switcher available in both the top **Header Bar** and **Settings → Language & Appearance**.
  - Supports **English (`en`)**, **العربية Arabic (`ar`, RTL)**, **اردو Urdu (`ur`, RTL)**, and **简体中文 Chinese Simplified (`zh`)** across navigation, pages, buttons, filters, and the Guide Book, persisted cleanly to SQLite.
- **Previous Test Build Highlights Included (V4.2.4 & V4.2.3)**:
  - **Bulk Student Roster Import** with interactive `.xlsx`/`.xlsm` column mapping (`ID`, `Name`, `Batch`, `Age`) and live preview.
  - **Custom Student Sequence Ordering** inside batches via drag-and-drop rows or Up/Down arrows, plus the **One-Click Batch Excel Copy Matrix**.
  - **Dynamic Excel Report Generator** with native OpenPyXL Bar/Pie charts, executive KPI summary cards, and live `=SUM(...)` formulas.
  - **Official PDF Report Downloads** powered by ReportLab with uploaded academy branding, Arabic subtitle, two-pass page numbering, and signature verification blocks.
  - **Multi-Student Category Collection & 1-Click ID Copying** across Absent, Takheer, Sabaq, Sabaqi, Manzil, and Leave.

---

## 📊 Version Evolution & Comparison (V2.0 to V4.3)

| Version | Series Name | Architecture & UI | Core Capabilities Added | Key Differences / Status |
|:---|:---|:---|:---|:---|
| **V2.0** | *Initial* | Legacy Tkinter | Basic Excel daily attendance parsing, fixed column structure, local database storage. | No custom classes, no React UI, no scoring, no charts, no brand customisation, fixed Excel layout only. |
| **V3.0** | *Muraja'ah* | Tkinter Native | Dynamic condition categories (Absent, Takheer, Sabaq, Sabaqi, Manzil), manual entry dialog, initial search. | No batch management, basic UI layouts, plain text report dump, no comparative analytics. |
| **V4.0** | *Itqan* | Tkinter High-Speed | SQLite WAL mode, multi-faceted filtering (Date, Day, Week, Month, Year, Date Range), bulk Excel export. | Plain text reports, no class grouping, static branding, no performance scoring index. |
| **V4.1** | *Hawiyyah* | Tkinter Custom | Custom institute name, Arabic subtitle, preset logo icons (`ن`, `📖`, `🕌`, `🌙`, `⭐`), custom image upload. | No batch/class grouping, no visual comparison charts, no composite scoring. |
| **V4.2.0** | *Nizam* | Tkinter Polished | Study batches/classes system, student batch assignments, 5-section segmented settings bar. | Canvas-only rendering, no timeframe progression tracking, no leaderboard ranking. |
| **V4.2.1** | *Basa'ir* | Tkinter + Canvas | Batch progress over time (Day, Week, Month, Year, All-Time), Canvas leaderboard, composite scoring (0–100%) with Islamic grade tiers, student streak row. | Tkinter frontend, lacked modern web animations, limited color picker customization. |
| **V4.2.2** | *Basa'ir* | React 19 + Tailwind v4 + WebView2 | Full React SPA overhaul, class-based dark/light mode toggle, 8-swatch accent palette picker + hex dropper, Help & Support web CTA, production hardening. | Static Excel export with no embedded charts, no PDF export capability, single student report lookup only. |
| **V4.2.3** | *Basa'ir Pro* *(Test)* | React 19 + Tailwind v4 + ReportLab + OpenPyXL Charts | Dynamic Excel reports with native Bar/Pie charts & formulas, Official PDF report generator with custom logo/branding, Multi-student category collection, One-click Student ID copying. | Test release; lacked bulk roster mapper, custom drag-and-drop sequence, and Excel copy matrix. |
| **V4.2.4** | *Basa'ir Ultra* *(Test)* | React 19 + Tailwind v4 + ReportLab + OpenPyXL + Custom Sort | Bulk student roster Excel import with field mapping (ID, Name, Batch, Age), Custom drag-and-drop / arrow ordering inside batches, and Batch Excel Copy Matrix. | Test release; lacked date-range filtration on Batch Roster & Analytics views, built-in Guide Book, and Multi-Language UI. |
| **V4.3** | **Basa'ir Final** | **React 19 + Tailwind v4 + Multi-Lang i18n (RTL/LTR) + SQLite** | **Batch & Analytics custom date-range filtration + direct Excel copy-paste**, **Searchable in-app Guide Book in Settings**, and **Full Multi-Language UI (English, Arabic, Urdu, Simplified Chinese)**. | **Official Final Production Product combining all V4.2.3–V4.2.4 features with full localization and handbook.** |

---

## ✨ Overview

Noor-ul-Hifz is built for institutes where teachers or office staff need to record daily student status such as:

- **غیر حاضری** — Absent
- **تاخیر** — Late
- **سبق کا ناغہ** — Sabaq not completed
- **سبقی کا ناغہ** — Sabqi not completed
- **منزل کا ناغہ** — Manzil not completed
- **رخصت** — Leave

---

## 🔒 Important Data Storage Location

When running as a packaged Windows application, records are stored locally and securely at:
```text
%LOCALAPPDATA%\Noor-ul-Hifz\student_logs.db
```
All data remains 100% offline, private, and protected on your computer.

---

## 👨‍💻 Author

### ALI QURESHI
**Software Developer**

- **Email:** [aliaqureshi75@gmail.com](mailto:aliaqureshi75@gmail.com)
- **Web Help & Support:** [https://noorulhifz.netlify.app/](https://noorulhifz.netlify.app/)
- **GitHub Repository:** [https://github.com/AliQ5/Noor-ul-Hifz_App](https://github.com/AliQ5/Noor-ul-Hifz_App)

---

## 📄 License

Copyright © ALI QURESHI.
Unless a separate license is provided with a specific release, the source code, branding, application design, and associated materials should not be redistributed, modified, or commercially reused without permission from the author.

---

## 📬 Support

For technical support or feature inquiries:
- ✉️ **Email:** [aliaqureshi75@gmail.com](mailto:aliaqureshi75@gmail.com)
- 🌐 **Online Documentation:** [https://noorulhifz.netlify.app/](https://noorulhifz.netlify.app/)
- 🐙 **Issue Tracker:** [GitHub Issues](https://github.com/AliQ5/Noor-ul-Hifz_App/issues)

---

## 🌙 Noor-ul-Hifz
**Simple records. Clear reports. Better student management.**
**نور الحفظ — Qur'an Memorization Student Monitoring System**
