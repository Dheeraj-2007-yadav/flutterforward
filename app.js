"use strict";
/* FlutterForward — Hero C redesign, migrated from the approved scratch build
   to the live file structure. Build 1798115000.
   Data: LESSONS meta (40) + lesson 1 inline below; quizzes EN+Hinglish and
   ranks come from data-core.js (verified identical to scratch data, so that
   file is unchanged); lessons 2-40 lazy-load data-lesson-N.js?v=FF_V and
   push into DATA.lessons; teardown mocks lazy-load from data-teardowns.js/.css;
   data-core.js and Firebase also lazy-load off the first paint. Resources UI lives in this file. */
var FF_V='1798510000';
var LESSONS = [{"id": "lesson-01-setup", "num": 1, "quizId": "quiz-01-setup", "title": "Setup & Your First App", "description": "Install Flutter, create your first project, and run it on your own phone \u2014 main(), runApp(), MaterialApp, Scaffold, and hot reload."}, {"id": "lesson-02-dart-basics", "num": 2, "quizId": "quiz-02-dart-basics", "title": "Dart Basics", "description": "The Dart you need for Flutter: variables, functions, conditions, loops, lists, maps, and strings."}, {"id": "lesson-03-dart-oop", "num": 3, "quizId": "quiz-03-dart-oop", "title": "Dart OOP + Null Safety", "description": "Model real things as Dart objects with classes, constructors, and inheritance \u2014 and write null-safe code that avoids crashes."}, {"id": "lesson-04-widgets", "num": 4, "quizId": "quiz-04-widgets", "title": "Everything Is a Widget", "description": "The core mental model: every screen is a tree of widgets. Build StatelessWidgets and compose small widgets into big screens."}, {"id": "lesson-05-layout", "num": 5, "quizId": "quiz-05-layout", "title": "Layout: Row, Column & Container", "description": "Arrange UI with Row, Column, and Container \u2014 axes, alignment, padding, overflow fixes, Expanded, and Flexible."}, {"id": "lesson-06-stack-scroll-responsive", "num": 6, "quizId": "quiz-06-stack-scroll-responsive", "title": "Stack, Scroll & Responsive UI", "description": "Layer widgets with Stack, scroll with SingleChildScrollView and Slivers, and make layouts fit phones and tablets."}, {"id": "lesson-07-app-structure", "num": 7, "quizId": "quiz-07-app-structure", "title": "App Structure: Bars, Tabs & Drawers", "description": "Build a complete app shell: AppBar, Drawer, bottom navigation, tabs, and floating action buttons."}, {"id": "lesson-08-navigation", "num": 8, "quizId": "quiz-08-navigation", "title": "Navigation & Routes", "description": "Move between screens with Navigator, pass data along, use named routes and go_router, and understand deep links."}, {"id": "lesson-09-theming", "num": 9, "quizId": "quiz-09-theming", "title": "Theming Your App", "description": "One theme, changed in one place: ThemeData, colors, fonts, light and dark modes, assets, and icons."}, {"id": "lesson-10-figma", "num": 10, "quizId": "quiz-10-figma", "title": "Design to Code: Figma Basics", "description": "Read a Figma file, pull out spacing, color, and type, and turn a design into Flutter widgets without guessing."}, {"id": "lesson-11-lists-grids", "num": 11, "quizId": "quiz-11-lists-grids", "title": "Lists & Grids", "description": "Show any amount of data with ListView, ListView.builder, GridView, separators, and pull to refresh."}, {"id": "lesson-12-forms", "num": 12, "quizId": "quiz-12-forms", "title": "Forms & User Input", "description": "Build login and signup screens that validate input, manage focus and keyboards, and show clear errors."}, {"id": "lesson-13-state", "num": 13, "quizId": "quiz-13-state", "title": "State & Interactivity", "description": "Make UI respond to taps with StatefulWidget and setState \u2014 and avoid the classic setState mistakes."}, {"id": "lesson-14-state-at-scale", "num": 14, "quizId": "quiz-14-state-at-scale", "title": "Managing State at Scale", "description": "Share state across widgets by lifting it up, see where prop drilling breaks, and pick state with a decision diagram."}, {"id": "lesson-15-provider", "num": 15, "quizId": "quiz-15-provider", "title": "Provider Essentials", "description": "Shared state the simple way: ChangeNotifier, Provider, Consumer, and MultiProvider, with the notifyListeners flow."}, {"id": "lesson-16-riverpod", "num": 16, "quizId": "quiz-16-riverpod", "title": "Riverpod", "description": "Provider\u2019s modern successor: safer, more testable providers that don\u2019t depend on context, including async providers."}, {"id": "lesson-17-bloc", "num": 17, "quizId": "quiz-17-bloc", "title": "BLoC / Cubit", "description": "Separate business logic from UI with events and states \u2014 Cubit first, then full Bloc, for big apps and teams."}, {"id": "lesson-18-getx", "num": 18, "quizId": "quiz-18-getx", "title": "GetX", "description": "State, navigation, and dependency injection in one package \u2014 plus an honest look at when GetX helps and when it doesn\u2019t."}, {"id": "lesson-19-async", "num": 19, "quizId": "quiz-19-async", "title": "Async in Dart", "description": "Wait for slow work without freezing the app: Futures, async/await, error handling, and the async flow."}, {"id": "lesson-20-json", "num": 20, "quizId": "quiz-20-json", "title": "Working with JSON Data", "description": "Turn raw JSON text into typed Dart models with fromJson/toJson, and show it safely with FutureBuilder."}, {"id": "lesson-21-apis", "num": 21, "quizId": "quiz-21-apis", "title": "Fetching from APIs", "description": "Get real data from the internet with http: GET and POST, loading and error states, Dio interceptors, and safe API keys."}, {"id": "lesson-22-streams", "num": 22, "quizId": "quiz-22-streams", "title": "Streams & Real-time Data", "description": "Listen to data that keeps changing: Streams, StreamBuilder, broadcast streams, and real-time UI."}, {"id": "lesson-23-local-save", "num": 23, "quizId": "quiz-23-local-save", "title": "Saving Data Locally", "description": "Make small data survive restarts with SharedPreferences \u2014 settings screens, save/read flow, and fallbacks."}, {"id": "lesson-24-local-database", "num": 24, "quizId": "quiz-24-local-database", "title": "Local Database", "description": "When key-value storage isn\u2019t enough: sqflite tables and CRUD, Hive as an alternative, and offline-first thinking."}, {"id": "lesson-25-firebase", "num": 25, "quizId": "quiz-25-firebase", "title": "Firebase Integration", "description": "Real login and a real cloud database without your own server: Firebase setup, Auth, Firestore CRUD, and security rules."}, {"id": "lesson-26-storage-push", "num": 26, "quizId": "quiz-26-storage-push", "title": "Firebase Storage & Push Notifications", "description": "Store photos in the cloud with Storage rules, and reach users with FCM push notifications and tokens."}, {"id": "lesson-27-backend-choices", "num": 27, "quizId": "quiz-27-backend-choices", "title": "Backend Choices: Supabase & REST", "description": "Pick the right backend for your app: Firebase vs Supabase vs your own REST server, with a decision diagram."}, {"id": "lesson-28-animations", "num": 28, "quizId": "quiz-28-animations", "title": "Animations", "description": "Make UI feel alive without overdoing it: implicit animations, AnimatedContainer, and Hero transitions."}, {"id": "lesson-29-explicit-animations", "num": 29, "quizId": "quiz-29-explicit-animations", "title": "Explicit Animations", "description": "Full control over motion: AnimationController, Tweens, Curves, staggered animations \u2014 and why dispose matters."}, {"id": "lesson-30-custom-ui", "num": 30, "quizId": "quiz-30-custom-ui", "title": "Custom UI: Painters & Clippers", "description": "Draw or cut the last 5% of UI yourself with CustomPainter and ClipPath \u2014 and know when not to."}, {"id": "lesson-31-performance", "num": 31, "quizId": "quiz-31-performance", "title": "Performance", "description": "Measure first, then fix: DevTools profiling, rebuild causes, const, list performance, isolates, and a 60fps checklist."}, {"id": "lesson-32-testing", "num": 32, "quizId": "quiz-32-testing", "title": "Testing", "description": "Write promises the computer checks forever: unit tests, widget tests, integration tests, and testable code."}, {"id": "lesson-33-device-features", "num": 33, "quizId": "quiz-33-device-features", "title": "Device Features", "description": "Bridge Flutter UI to phone hardware: camera, location and permissions, platform channels, and picking packages on pub.dev."}, {"id": "lesson-34-production-essentials", "num": 34, "quizId": "quiz-34-production-essentials", "title": "Production Essentials", "description": "Shipping is more than a build: security basics, analytics, accessibility, multiple languages, icon, and splash."}, {"id": "lesson-35-beyond-mobile", "num": 35, "quizId": "quiz-35-beyond-mobile", "title": "Beyond Mobile: Web & Desktop", "description": "One codebase, more screens: web and desktop builds, responsive to adaptive, and platform differences."}, {"id": "lesson-36-architecture", "num": 36, "quizId": "quiz-36-architecture", "title": "App Architecture", "description": "Structure apps that survive growth: Clean Architecture layers, MVVM, Repository pattern, GetIt, and folder structure."}, {"id": "lesson-37-ship-it", "num": 37, "quizId": "quiz-37-ship-it", "title": "Ship It", "description": "From your laptop to the stores: debug like a pro, release builds, APK vs AAB, store listings, and versioning."}, {"id": "lesson-38-release-engineering", "num": 38, "quizId": "quiz-38-release-engineering", "title": "Release Engineering", "description": "Automate the boring parts: flavors, signing, Fastlane, CI/CD with GitHub Actions or Codemagic, and a release checklist."}, {"id": "lesson-39-monetization", "num": 39, "quizId": "quiz-39-monetization", "title": "Monetization", "description": "Earn without annoying users: ads, in-app purchases, subscriptions, pricing, and store policy traps."}, {"id": "lesson-40-job-ready", "num": 40, "quizId": "quiz-40-job-ready", "title": "Job-Ready: Portfolio & Interviews", "description": "Turn what you built into proof that gets you hired: portfolio polish, GitHub, resume, and interview prep."}];
var LESSON_META=LESSONS;
/* Quiz meta inline so home/list/search render without data-core.js;
   full questions lazy-load with ensureDataCore() on quiz pages. */
var QUIZZES=LESSONS.map(function(l){
  return {id:l.quizId,lessonId:l.id,title:"Quiz: "+l.title,questions_en:null,questions_hi:null};});
var FF_QUIZ_HI={};
window.FF_QUIZ_HI=FF_QUIZ_HI;
var _dataCoreReady=false;
function ensureDataCore(){
  if(_dataCoreReady)return Promise.resolve();
  if(typeof DATA==="undefined")window.DATA={lessons:[]};
  return loadScript("data-core.js?v="+FF_V).then(function(){
    if(typeof DATA!=="undefined"&&DATA.quizzes&&DATA.quizzes.length){
      var lessons=DATA.lessons||[];
      QUIZZES=DATA.quizzes;
      QUIZZES.forEach(function(q){FF_QUIZ_HI[q.id]=q.questions_hi||[]});
      DATA.lessons=lessons;
    }
    _dataCoreReady=true;
  });
}
var LESSON_ONE = {"id": "lesson-01-setup", "num": 1, "title": "Setup & Your First App", "description": "Install Flutter, create your first project, and run it on your own phone \u2014 main(), runApp(), MaterialApp, Scaffold, and hot reload.", "html_en": "<p class=\"promise\">By the end of this lesson, you will run your first Flutter app on your own phone.</p>\n\n<h2><span class=\"n\">Part 1 \u2014</span> Install Flutter + Editor</h2>\n<p class=\"part-note\">You need only 3 things. Nothing more.</p>\n<ul>\n  <li><b>Flutter SDK</b> \u2014 Download it from Flutter's official site, for your system (Windows, macOS, or Linux).</li>\n  <li><b>Editor</b> \u2014 VS Code or Android Studio, whichever feels comfortable. Install the Flutter extension in it.</li>\n  <li><b>Android setup</b> \u2014 From Android Studio, install the Android SDK and one emulator. To run on a real phone, turn on USB Debugging in the phone's Developer Options.</li>\n  <li>After installing, run this command in the terminal: <code>flutter doctor</code></li>\n  <li>If <code>flutter doctor</code> shows green ticks, your setup is correct. If it says something is missing, fix only that one thing \u2014 do not redo the whole setup.</li>\n</ul>\n<div class=\"box\"><b>Why it matters:</b> Setup feels boring, but every later lesson depends on it. One correct setup now saves hours of strange errors later.</div>\n<div class=\"box warn\"><b>Common mistake:</b> If the terminal says the <code>flutter</code> command is not found, do not panic. It only means the Flutter folder's <code>bin</code> folder is not in your system's PATH. Add it to PATH, open a fresh terminal, and run <code>flutter doctor</code> again.</div>\n\n<h2><span class=\"n\">Part 2 \u2014</span> Create Your First Project</h2>\n<ul>\n  <li>Run this command in the terminal: <code>flutter create my_first_app</code></li>\n  <li>This creates a complete project for you \u2014 you do not start from an empty folder.</li>\n  <li>Your work will live in only 2 places. Flutter handles everything else.</li>\n</ul>\n<div class=\"fig\">\n  <p>Diagram \u2014 Project structure (mind-map)</p>\n  <svg viewBox=\"0 0 640 250\" role=\"img\" aria-label=\"Project structure mind map\">\n    <rect x=\"240\" y=\"8\" width=\"160\" height=\"40\" rx=\"10\" fill=\"#1e40af\"/><text x=\"320\" y=\"33\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"15\" font-weight=\"600\">my_first_app</text>\n    <line x1=\"320\" y1=\"48\" x2=\"120\" y2=\"80\" stroke=\"#1e40af\" stroke-width=\"1.5\"/><line x1=\"320\" y1=\"48\" x2=\"320\" y2=\"80\" stroke=\"#1e40af\" stroke-width=\"1.5\"/><line x1=\"320\" y1=\"48\" x2=\"520\" y2=\"80\" stroke=\"#1e40af\" stroke-width=\"1.5\"/>\n    <rect x=\"20\" y=\"80\" width=\"200\" height=\"40\" rx=\"10\" fill=\"#edf2ff\" stroke=\"#1e40af\"/><text x=\"120\" y=\"105\" text-anchor=\"middle\" fill=\"#171717\" font-size=\"14\" font-weight=\"600\">lib / main.dart</text>\n    <rect x=\"220\" y=\"80\" width=\"200\" height=\"40\" rx=\"10\" fill=\"#edf2ff\" stroke=\"#1e40af\"/><text x=\"320\" y=\"105\" text-anchor=\"middle\" fill=\"#171717\" font-size=\"14\" font-weight=\"600\">pubspec.yaml</text>\n    <rect x=\"420\" y=\"80\" width=\"200\" height=\"40\" rx=\"10\" fill=\"#edf2ff\" stroke=\"#1e40af\"/><text x=\"520\" y=\"105\" text-anchor=\"middle\" fill=\"#171717\" font-size=\"14\" font-weight=\"600\">android / ios / web</text>\n    <text x=\"120\" y=\"142\" text-anchor=\"middle\" fill=\"#555451\" font-size=\"13\">Your code is</text>\n    <text x=\"120\" y=\"160\" text-anchor=\"middle\" fill=\"#555451\" font-size=\"13\">written here</text>\n    <text x=\"320\" y=\"142\" text-anchor=\"middle\" fill=\"#555451\" font-size=\"13\">App name, version,</text>\n    <text x=\"320\" y=\"160\" text-anchor=\"middle\" fill=\"#555451\" font-size=\"13\">package list</text>\n    <text x=\"520\" y=\"142\" text-anchor=\"middle\" fill=\"#555451\" font-size=\"13\">Flutter handles these</text>\n    <text x=\"520\" y=\"160\" text-anchor=\"middle\" fill=\"#555451\" font-size=\"13\">\u2014 do not touch them</text>\n  </svg>\n</div>\n<div class=\"box\"><b>How to apply it:</b> Every Flutter project has this same structure. Once you know it, you will never feel lost in a new project \u2014 your code is always in <code>lib</code>.</div>\n\n<h2><span class=\"n\">Part 3 \u2014</span> main(), runApp(), MaterialApp</h2>\n<p class=\"part-note\">The whole app starts in just 3 steps. This code lives in <code>lib/main.dart</code>:</p>\n<pre><code>void main() {\n  runApp(const MyApp());\n}\n\nclass MyApp extends StatelessWidget {\n  const MyApp({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return MaterialApp(\n      home: Scaffold(\n        appBar: AppBar(title: const Text('My First App')),\n        body: const Center(child: Text('Hello, Flutter!')),\n      ),\n    );\n  }\n}</code></pre>\n<ul>\n  <li><b><code>main()</code></b> \u2014 The entry point of the app. Flutter looks for this function first.</li>\n  <li><b><code>runApp()</code></b> \u2014 Runs your app on the screen. Without it, nothing appears.</li>\n  <li><b><code>MaterialApp</code></b> \u2014 The shell of the app. It handles the theme, the title, and the first screen (<code>home</code>).</li>\n</ul>\n<div class=\"box\"><b>How to apply it:</b> Every new app repeats these same 3 steps. Only the screen inside <code>home</code> changes \u2014 the structure always stays the same.</div>\n\n<h2><span class=\"n\">Part 4 \u2014</span> The Scaffold Skeleton</h2>\n<p class=\"part-note\">Every screen has a skeleton. That skeleton is called <code>Scaffold</code>.</p>\n<div class=\"fig\">\n  <p>Diagram \u2014 Scaffold structure (mind-map)</p>\n  <svg viewBox=\"0 0 640 250\" role=\"img\" aria-label=\"Scaffold mind map\">\n    <rect x=\"240\" y=\"8\" width=\"160\" height=\"40\" rx=\"10\" fill=\"#1e40af\"/><text x=\"320\" y=\"33\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"15\" font-weight=\"600\">Scaffold</text>\n    <line x1=\"320\" y1=\"48\" x2=\"120\" y2=\"80\" stroke=\"#1e40af\" stroke-width=\"1.5\"/><line x1=\"320\" y1=\"48\" x2=\"320\" y2=\"80\" stroke=\"#1e40af\" stroke-width=\"1.5\"/><line x1=\"320\" y1=\"48\" x2=\"520\" y2=\"80\" stroke=\"#1e40af\" stroke-width=\"1.5\"/>\n    <rect x=\"20\" y=\"80\" width=\"200\" height=\"40\" rx=\"10\" fill=\"#edf2ff\" stroke=\"#1e40af\"/><text x=\"120\" y=\"105\" text-anchor=\"middle\" fill=\"#171717\" font-size=\"14\" font-weight=\"600\">appBar</text>\n    <rect x=\"220\" y=\"80\" width=\"200\" height=\"40\" rx=\"10\" fill=\"#edf2ff\" stroke=\"#1e40af\"/><text x=\"320\" y=\"105\" text-anchor=\"middle\" fill=\"#171717\" font-size=\"14\" font-weight=\"600\">body</text>\n    <rect x=\"420\" y=\"80\" width=\"200\" height=\"40\" rx=\"10\" fill=\"#edf2ff\" stroke=\"#1e40af\"/><text x=\"520\" y=\"105\" text-anchor=\"middle\" fill=\"#171717\" font-size=\"14\" font-weight=\"600\">floatingActionButton</text>\n    <text x=\"120\" y=\"142\" text-anchor=\"middle\" fill=\"#555451\" font-size=\"13\">Top bar \u2014</text>\n    <text x=\"120\" y=\"160\" text-anchor=\"middle\" fill=\"#555451\" font-size=\"13\">title shows here</text>\n    <text x=\"320\" y=\"142\" text-anchor=\"middle\" fill=\"#555451\" font-size=\"13\">The real content</text>\n    <text x=\"320\" y=\"160\" text-anchor=\"middle\" fill=\"#555451\" font-size=\"13\">of the screen \u2014 your UI</text>\n    <text x=\"520\" y=\"142\" text-anchor=\"middle\" fill=\"#555451\" font-size=\"13\">Round button at bottom \u2014</text>\n    <text x=\"520\" y=\"160\" text-anchor=\"middle\" fill=\"#555451\" font-size=\"13\">like a + add button</text>\n  </svg>\n</div>\n<ul>\n  <li><b><code>appBar</code></b> \u2014 The top bar, for the title.</li>\n  <li><b><code>body</code></b> \u2014 The real content of the screen. Your UI is built here.</li>\n  <li><b><code>floatingActionButton</code></b> \u2014 The round button at the bottom, like a + add button. It is optional \u2014 use it only when needed.</li>\n</ul>\n<div class=\"box\"><b>Why it matters:</b> Every screen of every real app is built on this skeleton \u2014 a chat screen or a profile screen, all the same. Once you know the skeleton, reading any screen becomes easy.</div>\n\n<h2><span class=\"n\">Part 5 \u2014</span> How Hot Reload Works</h2>\n<p class=\"part-note\">This is Flutter's biggest strength. It is why building UI in Flutter feels fast.</p>\n<div class=\"fig\">\n  <p>Diagram \u2014 Hot reload flow (process)</p>\n  <svg viewBox=\"0 0 640 170\" role=\"img\" aria-label=\"Hot reload flow\">\n    <rect x=\"10\" y=\"55\" width=\"130\" height=\"48\" rx=\"10\" fill=\"#edf2ff\" stroke=\"#1e40af\"/><text x=\"75\" y=\"83\" text-anchor=\"middle\" fill=\"#171717\" font-size=\"14\" font-weight=\"600\">Code change</text>\n    <line x1=\"140\" y1=\"79\" x2=\"170\" y2=\"79\" stroke=\"#1e40af\" stroke-width=\"2\"/><polygon points=\"170,79 160,73 160,85\" fill=\"#1e40af\"/>\n    <rect x=\"175\" y=\"55\" width=\"130\" height=\"48\" rx=\"10\" fill=\"#edf2ff\" stroke=\"#1e40af\"/><text x=\"240\" y=\"83\" text-anchor=\"middle\" fill=\"#171717\" font-size=\"14\" font-weight=\"600\">Hot reload</text>\n    <line x1=\"305\" y1=\"79\" x2=\"335\" y2=\"79\" stroke=\"#1e40af\" stroke-width=\"2\"/><polygon points=\"335,79 325,73 325,85\" fill=\"#1e40af\"/>\n    <rect x=\"340\" y=\"55\" width=\"130\" height=\"48\" rx=\"10\" fill=\"#edf2ff\" stroke=\"#1e40af\"/><text x=\"410\" y=\"83\" text-anchor=\"middle\" fill=\"#171717\" font-size=\"14\" font-weight=\"600\">New UI appears</text>\n    <line x1=\"470\" y1=\"79\" x2=\"500\" y2=\"79\" stroke=\"#1e40af\" stroke-width=\"2\"/><polygon points=\"500,79 490,73 490,85\" fill=\"#1e40af\"/>\n    <rect x=\"505\" y=\"55\" width=\"125\" height=\"48\" rx=\"10\" fill=\"#1e40af\"/><text x=\"567\" y=\"83\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"600\">State kept</text>\n    <text x=\"320\" y=\"140\" text-anchor=\"middle\" fill=\"#555451\" font-size=\"13\">The whole app does not restart \u2014 only the changed UI updates, in seconds.</text>\n  </svg>\n</div>\n<ul>\n  <li><b>Hot reload</b> \u2014 Change code, save, and the UI updates in seconds. The app's state (like a counter value or form text) is kept.</li>\n  <li><b>Hot restart</b> \u2014 The app starts again and state is reset. Use it when you changed something tied to state.</li>\n  <li><b>Full restart</b> \u2014 Everything starts fresh. Use it when nothing else makes sense \u2014 this is the last option.</li>\n</ul>\n<div class=\"box\"><b>How to apply it:</b> While building UI, always use hot reload. Restarting the app after every small change wastes time \u2014 this one habit makes you fast.</div>\n<div class=\"box warn\"><b>Common mistake:</b> Hot reload does not pick up changes to <code>main()</code> itself or to top-level initialisation. If a change in <code>main()</code> seems to do nothing, do a hot restart instead.</div>\n\n<h2><span class=\"n\">Part 6 \u2014</span> Run Your First App</h2>\n<ul>\n  <li><b>On an emulator:</b> Start the emulator from Android Studio, then run <code>flutter run</code> in the terminal.</li>\n  <li><b>On a real phone:</b> Connect the phone with USB, keep USB Debugging on, then run <code>flutter run</code>.</li>\n  <li>Once the app runs, change <code>Text('Hello, Flutter!')</code> and save \u2014 hot reload should show the new text at once.</li>\n  <li>This is your first test: if the text changed and the UI updated, your setup is 100% correct.</li>\n</ul>\n<div class=\"box warn\"><b>Common mistake:</b> If you see a <code>No devices found</code> error, first check \u2014 is the emulator running, or is the phone connected? Without a device, <code>flutter run</code> cannot work.</div>\n<div class=\"box\"><b>Why it matters:</b> Running on a real phone early removes fear. From here on, every lesson ends with something you can see running, not just read about.</div>", "html_hi": "<p class=\"promise\">By the end of this lesson, you will run your first Flutter app on your own phone.</p>\n\n<h2><span class=\"n\">Part 1 \u2014</span> Flutter + Editor Install Karo</h2>\n<p class=\"part-note\">Sirf 3 cheezein chahiye. Usse zyada kuch nahi.</p>\n<ul>\n  <li><b>Flutter SDK</b> \u2014 Flutter ki official site se download karo, apne system ke hisaab se (Windows / macOS / Linux).</li>\n  <li><b>Editor</b> \u2014 VS Code ya Android Studio, jo tumhe comfortable lage. Dono me Flutter extension install karo.</li>\n  <li><b>Android setup</b> \u2014 Android Studio se Android SDK + ek emulator install karo. Real phone par chalana ho to phone me Developer Options me USB Debugging on karo.</li>\n  <li>Install ke baad terminal me ye command chalao: <code>flutter doctor</code></li>\n  <li><code>flutter doctor</code> green tick deta hai to setup sahi hai. Jo cheez missing bataye, sirf wahi fix karo \u2014 poora setup dobara mat karo.</li>\n</ul>\n<div class=\"box\"><b>Kyon zaroori hai:</b> Setup boring lagta hai, par aage ki har lesson isi par khadi hai. Ek baar sahi setup ho gaya to aage ajeeb errors se ghanton ki pareshani bachegi.</div>\n<div class=\"box warn\"><b>Common mistake:</b> Terminal me <code>flutter</code> command na mile to ghabrao mat. Iska matlab sirf ye hai ki Flutter ka folder tumhare system ke PATH me nahi hai. Flutter folder ka <code>bin</code> path PATH me add karo, terminal dobara kholo, phir <code>flutter doctor</code> chalao.</div>\n\n<h2><span class=\"n\">Part 2 \u2014</span> Pehla Project Banao</h2>\n<ul>\n  <li>Terminal me ye command chalao: <code>flutter create my_first_app</code></li>\n  <li>Isse ek poora project ban jata hai \u2014 tumhe khaali folder se shuru nahi karna padta.</li>\n  <li>Project ke andar sirf 2 jagah tumhara kaam hoga, baaki sab Flutter sambhalta hai.</li>\n</ul>\n<div class=\"fig\">\n  <p>Diagram \u2014 Project structure (mind-map)</p>\n  <svg viewBox=\"0 0 640 250\" role=\"img\" aria-label=\"Project structure mind map\">\n    <rect x=\"240\" y=\"8\" width=\"160\" height=\"40\" rx=\"10\" fill=\"#1e40af\"/><text x=\"320\" y=\"33\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"15\" font-weight=\"600\">my_first_app</text>\n    <line x1=\"320\" y1=\"48\" x2=\"120\" y2=\"80\" stroke=\"#1e40af\" stroke-width=\"1.5\"/><line x1=\"320\" y1=\"48\" x2=\"320\" y2=\"80\" stroke=\"#1e40af\" stroke-width=\"1.5\"/><line x1=\"320\" y1=\"48\" x2=\"520\" y2=\"80\" stroke=\"#1e40af\" stroke-width=\"1.5\"/>\n    <rect x=\"20\" y=\"80\" width=\"200\" height=\"40\" rx=\"10\" fill=\"#edf2ff\" stroke=\"#1e40af\"/><text x=\"120\" y=\"105\" text-anchor=\"middle\" fill=\"#171717\" font-size=\"14\" font-weight=\"600\">lib / main.dart</text>\n    <rect x=\"220\" y=\"80\" width=\"200\" height=\"40\" rx=\"10\" fill=\"#edf2ff\" stroke=\"#1e40af\"/><text x=\"320\" y=\"105\" text-anchor=\"middle\" fill=\"#171717\" font-size=\"14\" font-weight=\"600\">pubspec.yaml</text>\n    <rect x=\"420\" y=\"80\" width=\"200\" height=\"40\" rx=\"10\" fill=\"#edf2ff\" stroke=\"#1e40af\"/><text x=\"520\" y=\"105\" text-anchor=\"middle\" fill=\"#171717\" font-size=\"14\" font-weight=\"600\">android / ios / web</text>\n    <text x=\"120\" y=\"142\" text-anchor=\"middle\" fill=\"#555451\" font-size=\"13\">Tumhara code yahan</text>\n    <text x=\"120\" y=\"160\" text-anchor=\"middle\" fill=\"#555451\" font-size=\"13\">likha jayega</text>\n    <text x=\"320\" y=\"142\" text-anchor=\"middle\" fill=\"#555451\" font-size=\"13\">App ka naam, version,</text>\n    <text x=\"320\" y=\"160\" text-anchor=\"middle\" fill=\"#555451\" font-size=\"13\">packages ki list</text>\n    <text x=\"520\" y=\"142\" text-anchor=\"middle\" fill=\"#555451\" font-size=\"13\">Flutter khud sambhalta</text>\n    <text x=\"520\" y=\"160\" text-anchor=\"middle\" fill=\"#555451\" font-size=\"13\">hai \u2014 chhedna mat</text>\n  </svg>\n</div>\n<div class=\"box\"><b>Kaise apply karein:</b> Har Flutter project ka yehi structure hota hai. Ek baar ye samajh gaya to koi bhi project khologe, kabhi lost nahi hoge \u2014 code hamesha <code>lib</code> me milega.</div>\n\n<h2><span class=\"n\">Part 3 \u2014</span> main(), runApp(), MaterialApp</h2>\n<p class=\"part-note\">Poora app sirf 3 steps me shuru hota hai. Ye code <code>lib/main.dart</code> me likha hota hai:</p>\n<pre><code>void main() {\n  runApp(const MyApp());\n}\n\nclass MyApp extends StatelessWidget {\n  const MyApp({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return MaterialApp(\n      home: Scaffold(\n        appBar: AppBar(title: const Text('My First App')),\n        body: const Center(child: Text('Hello, Flutter!')),\n      ),\n    );\n  }\n}</code></pre>\n<ul>\n  <li><b><code>main()</code></b> \u2014 App ka entry point. Flutter sabse pehle yehi function dhoondhta hai.</li>\n  <li><b><code>runApp()</code></b> \u2014 Tumhara app screen par chalata hai. Iske bina kuch dikhega nahi.</li>\n  <li><b><code>MaterialApp</code></b> \u2014 App ka shell. Ye theme, title aur pehli screen (<code>home</code>) sambhalta hai.</li>\n</ul>\n<div class=\"box\"><b>Kaise apply karein:</b> Har naye app me yehi 3 steps repeat honge. Sirf <code>home</code> ke andar ki screen badlegi \u2014 structure hamesha yehi rahega.</div>\n\n<h2><span class=\"n\">Part 4 \u2014</span> Scaffold Ka Skeleton</h2>\n<p class=\"part-note\">Har screen ka ek skeleton hota hai. Us skeleton ka naam hai <code>Scaffold</code>.</p>\n<div class=\"fig\">\n  <p>Diagram \u2014 Scaffold structure (mind-map)</p>\n  <svg viewBox=\"0 0 640 250\" role=\"img\" aria-label=\"Scaffold mind map\">\n    <rect x=\"240\" y=\"8\" width=\"160\" height=\"40\" rx=\"10\" fill=\"#1e40af\"/><text x=\"320\" y=\"33\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"15\" font-weight=\"600\">Scaffold</text>\n    <line x1=\"320\" y1=\"48\" x2=\"120\" y2=\"80\" stroke=\"#1e40af\" stroke-width=\"1.5\"/><line x1=\"320\" y1=\"48\" x2=\"320\" y2=\"80\" stroke=\"#1e40af\" stroke-width=\"1.5\"/><line x1=\"320\" y1=\"48\" x2=\"520\" y2=\"80\" stroke=\"#1e40af\" stroke-width=\"1.5\"/>\n    <rect x=\"20\" y=\"80\" width=\"200\" height=\"40\" rx=\"10\" fill=\"#edf2ff\" stroke=\"#1e40af\"/><text x=\"120\" y=\"105\" text-anchor=\"middle\" fill=\"#171717\" font-size=\"14\" font-weight=\"600\">appBar</text>\n    <rect x=\"220\" y=\"80\" width=\"200\" height=\"40\" rx=\"10\" fill=\"#edf2ff\" stroke=\"#1e40af\"/><text x=\"320\" y=\"105\" text-anchor=\"middle\" fill=\"#171717\" font-size=\"14\" font-weight=\"600\">body</text>\n    <rect x=\"420\" y=\"80\" width=\"200\" height=\"40\" rx=\"10\" fill=\"#edf2ff\" stroke=\"#1e40af\"/><text x=\"520\" y=\"105\" text-anchor=\"middle\" fill=\"#171717\" font-size=\"14\" font-weight=\"600\">floatingActionButton</text>\n    <text x=\"120\" y=\"142\" text-anchor=\"middle\" fill=\"#555451\" font-size=\"13\">Upar ki patti \u2014</text>\n    <text x=\"120\" y=\"160\" text-anchor=\"middle\" fill=\"#555451\" font-size=\"13\">title yahan dikhta hai</text>\n    <text x=\"320\" y=\"142\" text-anchor=\"middle\" fill=\"#555451\" font-size=\"13\">Screen ka asli content</text>\n    <text x=\"320\" y=\"160\" text-anchor=\"middle\" fill=\"#555451\" font-size=\"13\">\u2014 yahan tumhara UI</text>\n    <text x=\"520\" y=\"142\" text-anchor=\"middle\" fill=\"#555451\" font-size=\"13\">Neeche ka gol button \u2014</text>\n    <text x=\"520\" y=\"160\" text-anchor=\"middle\" fill=\"#555451\" font-size=\"13\">jaise + add button</text>\n  </svg>\n</div>\n<ul>\n  <li><b><code>appBar</code></b> \u2014 Upar ki patti, title ke liye.</li>\n  <li><b><code>body</code></b> \u2014 Screen ka asli content. Tumhara UI yahin banega.</li>\n  <li><b><code>floatingActionButton</code></b> \u2014 Neeche ka gol button, jaise + add button. Optional hai \u2014 zaroorat ho tabhi lagao.</li>\n</ul>\n<div class=\"box\"><b>Kyon zaroori hai:</b> Har real app ki har screen isi skeleton par banti hai \u2014 WhatsApp ki chat screen ho ya Instagram ki profile. Skeleton ek baar samajh gaya to har screen padhna aasaan ho jayega.</div>\n\n<h2><span class=\"n\">Part 5 \u2014</span> Hot Reload Kaise Kaam Karta Hai</h2>\n<p class=\"part-note\">Ye Flutter ki sabse badi taakat hai. Isiliye Flutter me UI banana fast lagta hai.</p>\n<div class=\"fig\">\n  <p>Diagram \u2014 Hot reload flow (process)</p>\n  <svg viewBox=\"0 0 640 170\" role=\"img\" aria-label=\"Hot reload flow\">\n    <rect x=\"10\" y=\"55\" width=\"130\" height=\"48\" rx=\"10\" fill=\"#edf2ff\" stroke=\"#1e40af\"/><text x=\"75\" y=\"83\" text-anchor=\"middle\" fill=\"#171717\" font-size=\"14\" font-weight=\"600\">Code change</text>\n    <line x1=\"140\" y1=\"79\" x2=\"170\" y2=\"79\" stroke=\"#1e40af\" stroke-width=\"2\"/><polygon points=\"170,79 160,73 160,85\" fill=\"#1e40af\"/>\n    <rect x=\"175\" y=\"55\" width=\"130\" height=\"48\" rx=\"10\" fill=\"#edf2ff\" stroke=\"#1e40af\"/><text x=\"240\" y=\"83\" text-anchor=\"middle\" fill=\"#171717\" font-size=\"14\" font-weight=\"600\">Hot reload</text>\n    <line x1=\"305\" y1=\"79\" x2=\"335\" y2=\"79\" stroke=\"#1e40af\" stroke-width=\"2\"/><polygon points=\"335,79 325,73 325,85\" fill=\"#1e40af\"/>\n    <rect x=\"340\" y=\"55\" width=\"130\" height=\"48\" rx=\"10\" fill=\"#edf2ff\" stroke=\"#1e40af\"/><text x=\"410\" y=\"83\" text-anchor=\"middle\" fill=\"#171717\" font-size=\"14\" font-weight=\"600\">Nayi UI dikhi</text>\n    <line x1=\"470\" y1=\"79\" x2=\"500\" y2=\"79\" stroke=\"#1e40af\" stroke-width=\"2\"/><polygon points=\"500,79 490,73 490,85\" fill=\"#1e40af\"/>\n    <rect x=\"505\" y=\"55\" width=\"125\" height=\"48\" rx=\"10\" fill=\"#1e40af\"/><text x=\"567\" y=\"83\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"600\">State bachi rahi</text>\n    <text x=\"320\" y=\"140\" text-anchor=\"middle\" fill=\"#555451\" font-size=\"13\">Poora app dobara start nahi hota \u2014 sirf badla hua UI update hota hai, seconds me.</text>\n  </svg>\n</div>\n<ul>\n  <li><b>Hot reload</b> \u2014 Code badlo, save karo, UI seconds me update. App ka state (jaise counter ki value, form ka text) bacha rehta hai.</li>\n  <li><b>Hot restart</b> \u2014 App dobara start hota hai, state reset ho jati hai. Tab use karo jab state se judi cheez badli ho.</li>\n  <li><b>Full restart</b> \u2014 Sab kuch dobara. Tab use karo jab kuch samajh na aaye ki kyon nahi chal raha \u2014 ye last option hai.</li>\n</ul>\n<div class=\"box\"><b>Kaise apply karein:</b> UI banate waqt hamesha hot reload use karo. Har chhote change ke baad app dobara start karna time barbaad hai \u2014 yehi aadat tumhe fast banayegi.</div>\n<div class=\"box warn\"><b>Common mistake:</b> Hot reload <code>main()</code> ke andar ke change ko nahi uthata. Agar <code>main()</code> me change karke kuch nahi badla to hot restart karo.</div>\n\n<h2><span class=\"n\">Part 6 \u2014</span> Pehla App Chalao</h2>\n<ul>\n  <li><b>Emulator par:</b> Android Studio se emulator start karo, phir terminal me <code>flutter run</code> chalao.</li>\n  <li><b>Real phone par:</b> Phone ko USB se connect karo, USB Debugging on rakho, phir <code>flutter run</code> chalao.</li>\n  <li>App chalne ke baad <code>Text('Hello, Flutter!')</code> ko badal ke dobara save karo \u2014 hot reload se naya text turant dikhna chahiye.</li>\n  <li>Yehi tumhara pehla test hai: text badla aur UI update hua to setup 100% sahi hai.</li>\n</ul>\n<div class=\"box warn\"><b>Common mistake:</b> <code>No devices found</code> error aaye to pehle check karo \u2014 emulator chal raha hai ya phone connected hai? Device ke bina <code>flutter run</code> kaam nahi karega.</div>\n<div class=\"box\"><b>Kyon zaroori hai:</b> Real phone par jaldi chalana dar khatam karta hai. Aage se har lesson sirf padhne ka nahi, chala ke dekhne ka hoga.</div>"};
var TD_SCREENS={
 "WhatsApp":[["whatsapp","Chat screen",68],["whatsapp-status","Status viewer",28]],
 "Instagram":[["instagram","Profile",74],["instagram-reels","Reels",80]],
 "Swiggy-style":[["swiggy","Home",115],["swiggy-menu","Restaurant menu",97]],
 "Settings":[["settings","App settings",92],["settings-appearance","Appearance",48],["settings-notifications","Notifications",57]],
 "Login":[["login","Sign in",35],["login-signup","Sign up",37]],
 "YouTube":[["youtube","Home feed",49],["youtube-player","Video player",66],["youtube-search","Search",51]],
 "Spotify":[["spotify","Home",98],["spotify-player","Now Playing",35],["spotify-search","Search",37],["spotify-playlist","Playlist",46]],
 "Amazon":[["amazon","Home",101],["amazon-product","Product detail",76],["amazon-checkout","Cart & Checkout",64]],
 "Gmail":[["gmail","Inbox",50],["gmail-compose","Compose",23],["gmail-drawer","Navigation drawer",35]],
 "Netflix":[["netflix","Home",70],["netflix-detail","Title detail",65]],
 "Calculator":[["calculator","Main pad",70]],
 "Notes":[["notes","Home",41]],
 "Tasks":[["tasks","Task list",42]]};
var TEARDOWN_APPS={};
Object.keys(TD_SCREENS).forEach(function(app){
  TEARDOWN_APPS[app]=TD_SCREENS[app].map(function(s){return [s[1],s[2]]});});
var FIREBASE_CONFIG = {apiKey:"AIzaSyCp2thp67ICMbOUDZoBzh0PTbKqp9DNjto",authDomain:"flutterforward-2f275.firebaseapp.com",projectId:"flutterforward-2f275",storageBucket:"flutterforward-2f275.firebasestorage.app",messagingSenderId:"1037995308206",appId:"1:1037995308206:web:276ba49391aafdbd82293f"};

var PHASES=[
 {name:"Dart fundamentals and setup",from:1,to:3},
 {name:"Core UI development",from:4,to:12},
 {name:"State management",from:13,to:18},
 {name:"Data and networking",from:19,to:24},
 {name:"Backend and cloud services",from:25,to:27},
 {name:"Advanced UI and production essentials",from:28,to:35},
 {name:"Launch and career readiness",from:36,to:40}];
var RANKS=[["Hello Worlder",0],["Dart Explorer",3],["Widget Tinkerer",7],["Layout Architect",12],
 ["State Wrangler",18],["Data Wizard",24],["Backend Builder",27],["Animation Alchemist",31],
 ["App Craftsman",35],["Flutter Master",40]];
var FREE_LESSONS=3, PASS_PERCENT=70;
/* Hinglish UI/meta: titles, descriptions, cover and lesson/quiz chrome.
   Technical terms stay English, as in the Hinglish lesson content. */
var LESSON_HI=[["Setup aur Tumhari Pehli App", "Flutter install karo, pehla project banao aur apne phone par chalao — main(), runApp(), MaterialApp, Scaffold aur hot reload.", "Is lesson ke end tak tum apni pehli Flutter app apne phone par chala loge."], ["Dart ki Basics", "Flutter ke liye chahiye wali Dart: variables, functions, conditions, loops, lists, maps aur strings.", "Dart wo language hai jisme Flutter apps likhi jati hain. Is lesson ke baad tum simple Dart programs confidence se padh aur likh paoge."], ["Dart OOP + Null Safety", "Asli cheezon ko Dart objects ki tarah model karo — classes, constructors, inheritance — aur null-safe code likho jo crash se bachaye.", "Is lesson ke baad tum student, product ya user jaisi asli cheezon ko Dart objects bana paoge, aur samjhoge ki Dart apps pehle se kam crash kyon hoti hain."], ["Har Cheez Ek Widget Hai", "Asli soch ye hai: har screen widgets ka tree hai. StatelessWidget banao aur chhote widgets jod kar badi screens banao.", "Is lesson ke baad tum kisi bhi screen ko dekh kar bata paoge ki ye kin widgets se bani hai."], ["Layout: Row, Column aur Container", "Row, Column aur Container se UI sajao — axes, alignment, padding, overflow fix, Expanded aur Flexible.", "Is lesson ke baad tum screen par kuch bhi arrange kar paoge — side by side, upar-neeche, ya styled box ke andar."], ["Stack, Scroll aur Responsive UI", "Stack se widgets layer karo, SingleChildScrollView aur Slivers se scroll karo, aur layout phone-tablet dono par fit karo.", "Is lesson ke baad tumhari screens layer hongi, scroll hongi, aur phone-tablet dono par fit hongi — sirf ek size par nahi."], ["App Structure: Bars, Tabs aur Drawers", "Poora app shell banao: AppBar, Drawer, bottom navigation, tabs aur floating action button.", "Is lesson ke baad tum poora app shell bana paoge — top bar, side menu, bottom tabs aur floating button."], ["Navigation aur Routes", "Navigator se screens ke beech jao, data saath bhejo, named routes aur go_router use karo, deep links samjho.", "Is lesson ke baad tum screens ke beech ja paoge, data bhej paoge, aur samjhoge ki links tumhari app kaise kholte hain."], ["Apni App ko Theme Do", "Ek theme, ek jagah se badlo: ThemeData, colors, fonts, light-dark mode, assets aur icons.", "Is lesson ke baad tumhari app har jagah ek jaisi dikhegi — ek theme, ek jagah se change."], ["Design se Code: Figma Basics", "Figma file padho, spacing, color aur type nikalo, aur bina guess kiye design ko Flutter widgets me badlo.", "Is lesson ke baad tum design file padh kar use Flutter widgets me badal paoge — bina guess kiye."], ["Lists aur Grids", "ListView, ListView.builder, GridView, separators aur pull-to-refresh se kitna bhi data dikhao.", "Is lesson ke baad tum kitna bhi data dikha paoge — scrolling lists, grids aur refresh hone wale feeds."], ["Forms aur User Input", "Login-signup screens banao jo input validate karein, focus-keyboard sambhalein aur saaf errors dikhayein.", "Is lesson ke baad tum login-signup screens bana paoge jo input check karein aur saaf error dikhayein."], ["State aur Interactivity", "StatefulWidget aur setState se UI ko taps par react karwao — aur aam setState galtiyon se bacho.", "Is lesson ke baad tumhari app sirf dikhegi nahi — tap par badlegi bhi."], ["Bade Scale par State Sambhalna", "State upar utha kar widgets me share karo, dekho prop drilling kahan toot-ti hai, decision diagram se sahi tareeka chuno.", "Jab ek value poori app ko chahiye ho, to setState akela kaafi nahi rehta."], ["Provider ki Zaroori Baatein", "Shared state ka seedha tareeka: ChangeNotifier, Provider, Consumer, MultiProvider aur notifyListeners flow.", "Shared state ka sabse seedha tareeka — Flutter team ka recommended starting point."], ["Riverpod", "Provider ka modern successor: zyada safe, zyada testable providers jo context par depend nahi karte, async providers ke saath.", "Provider ka modern uttaradhikari — zyada safe, zyada testable, context se azaad."], ["BLoC / Cubit", "Events aur states se business logic ko UI se alag karo — pehle Cubit, phir poora Bloc, badi apps aur teams ke liye.", "Business logic ko UI se alag karne ka sabse sakht, sabse testable tareeka."], ["GetX", "State, navigation aur dependency injection ek package me — aur imaandaar nazar ki GetX kab fayda deta hai, kab nahi.", "Teen tools, ek package — aur ek imaandaar nazar uski keemat par."], ["Dart me Async", "App freeze kiye bina slow kaam ka wait karo: Futures, async/await, error handling aur async flow.", "Kuch kaam time leta hai — network call, file read, database query. Ye lesson dikhata hai ki Dart app freeze kiye bina wait kaise karta hai."], ["JSON Data ke Saath Kaam", "Raw JSON text ko fromJson/toJson se typed Dart models me badlo aur FutureBuilder se safely dikhao.", "APIs JSON me baat karti hain. Ye lesson us raw text ko typed Dart objects me badalta hai jinhe tumhari UI safely use kar sakti hai."], ["APIs se Data Lana", "http se internet se asli data lao-bhejo: GET, POST, loading-error states, Dio interceptors aur safe API keys.", "Yahan tumhari app internet se baat karti hai: asli data andar, asli data bahar, imaandaar loading aur error states ke saath."], ["Streams aur Real-time Data", "Badalte rehne wale data ko suno: Streams, StreamBuilder, broadcast streams aur real-time UI.", "Future ek jawab deta hai. Stream jawab deta rehta hai. Live data — chats, prices, locations — screen tak aise hi pahunchta hai."], ["Data Phone me Save Karna", "SharedPreferences se chhota data restart ke baad bhi bachao — settings screens, save/read flow aur fallbacks.", "App band karo, dobara kholo — settings wahi milni chahiye. Ye lesson chhote data ko restart ke baad bhi bachata hai."], ["Local Database", "Jab key-value storage kaafi na ho: sqflite tables aur CRUD, Hive alternative, aur offline-first soch.", "Settings key-value me fit hoti hain. Asli user data — notes, todos, orders — ko database chahiye. Ye lesson wahi deta hai."], ["Firebase Jodna", "Apne server ke bina asli login aur asli cloud database: Firebase setup, Auth, Firestore CRUD aur security rules.", "Is lesson ke baad tum apni app ko asli login aur asli cloud database de paoge — apna server banaye bina."], ["Firebase Storage aur Push Notifications", "Storage rules ke saath photos cloud me rakho, aur FCM push notifications aur tokens se users tak pahuncho.", "Is lesson ke baad tumhari app photos cloud me rakh payegi aur notifications se users ko bula payegi — app band ho tab bhi."], ["Backend Choices: Supabase aur REST", "Apni app ke liye sahi backend chuno: Firebase vs Supabase vs apna REST server, decision diagram ke saath.", "Is lesson ke baad tum apni app ke liye sahi backend chun paoge — Firebase, Supabase ya apna server — aur wajah bhi bata paoge, guess nahi karna padega."], ["Animations", "UI ko bina overdo kiye zinda feel karwao: implicit animations, AnimatedContainer aur Hero transitions.", "Achhi animation show-off nahi karti — chupchaap user ko batati hai ki abhi kya badla."], ["Explicit Animations", "Motion par poora control: AnimationController, Tweens, Curves, staggered animations — aur dispose kyon zaroori hai.", "Jab poora control chahiye — repeat, reverse, chain ya choreograph — to animation tum khud chalate ho."], ["Custom UI: Painters aur Clippers", "UI ka aakhri 5% khud draw ya cut karo CustomPainter aur ClipPath se — aur jano kab nahi karna chahiye.", "Built-in widgets 95% screens sambhal lete hain. Aakhri 5% ke liye — wave, curve, shape — tum khud draw ya cut karte ho."], ["Performance", "Pehle measure karo, phir fix: DevTools profiling, rebuild ki wajah, const, list performance, isolates aur 60fps checklist.", "Fast apps guess karke nahi banti. Pehle measure karo, phir exactly wahi fix karo jo slow hai."], ["Testing", "Aise vaade likho jinhe computer hamesha check kare: unit tests, widget tests, integration tests aur testable code.", "Test ek vaada hai jo tum ek baar likhte ho: ye chalta rehna chahiye — aur computer use hamesha check karta hai."], ["Device Features", "Flutter UI ko phone hardware se jodo: camera, location, permissions, platform channels aur pub.dev se packages chunna.", "Flutter UI draw karta hai. Phone camera, GPS aur sensors deta hai — packages dono ko jodte hain."], ["Production ki Zaroori Baatein", "Ship karna sirf build nahi hai: security basics, analytics, accessibility, kai languages, icon aur splash.", "Ship karna sirf build nahi hai. Security, measurement, sabke liye access, aur polished pehli impression bhi hai."], ["Mobile se Aage: Web aur Desktop", "Ek codebase, zyada screens: web-desktop builds, responsive se adaptive, aur platform ke farak.", "Ek codebase, zyada screens — lekin phone layout ko chauda kheench dena desktop app nahi hota."], ["App Architecture", "Aisi apps structure karo jo growth me bhi tikti hain: Clean Architecture layers, MVVM, Repository pattern, GetIt aur folder structure.", "Chhoti apps achhe code par chalti hain. Badi apps sirf achhi architecture par tikti hain — ye lesson wahi structure dikhata hai."], ["Ship Karo", "Laptop se stores tak: pro ki tarah debug, release builds, APK vs AAB, store listings aur versioning.", "Jo app koi install hi na kar sake wo app nahi hai — ye lesson tumhare code ko laptop se stores tak le jata hai."], ["Release Engineering", "Boring hisse automate karo: flavors, signing, Fastlane, GitHub Actions ya Codemagic se CI/CD, aur release checklist.", "Ek manual release kaam hai. Dus manual releases galtiyon ka source hain — isliye boring hisse automate karo."], ["Monetization", "Users ko pareshan kiye bina kamao: ads, in-app purchases, subscriptions, pricing aur store policy ke jaal.", "Achhi apps users ko pareshan kiye bina paisa kamati hain — ye lesson imaandaar tareeke batata hai."], ["Job-Ready: Portfolio aur Interviews", "Jo banaya use naukri dilane wale saboot me badlo: portfolio polish, GitHub, resume aur interview prep.", "Tumne course khatam kar liya. Ab jo banaya hai use us saboot me badlo jo tumhe naukri dilaye."]];
var PHASE_HI=["Dart ki neev aur setup","Core UI banana","State sambhalna","Data aur networking","Backend aur cloud services","Advanced UI aur production ki baatein","Launch aur career ki taiyaari"];
/* Hinglish is scoped to the selected lesson/quiz only: the rest of
   the site (home, lists, cards, search, navbar) stays English. */
function isHi(){return typeof state!=="undefined"&&state.lang==="hi"&&
  /^#\/(lesson|quiz)\//.test(location.hash||"")}
function T(en,hi){return isHi()?hi:en}
function lessonTitle(l){return l?(isHi()&&LESSON_HI[l.num-1]?LESSON_HI[l.num-1][0]:l.title):""}
function lessonDesc(l){return l?(isHi()&&LESSON_HI[l.num-1]?LESSON_HI[l.num-1][1]:l.description):""}
function phaseName(p){var i=PHASES.indexOf(p);return isHi()&&PHASE_HI[i]?PHASE_HI[i]:p.name}
function statusLabel(x){if(!isHi())return x;return {"Done":"Ho gaya","Current":"Abhi wala","Locked":"Locked","Unlocked":"Khula hai","Up next":"Agla hai","Later":"Baad me","Passed":"Pass ho gaya"}[x]||x}

/* B2: per-lesson estimate from real content length (html_en words at
   ~90 wpm read-and-try pace, rounded) + real part (<h2>) count. */
var LESSON_MINS=[10,13,14,7,9,8,9,10,9,8,9,10,8,6,7,8,8,8,7,9,10,8,8,10,15,15,11,7,7,6,9,8,8,9,8,11,11,11,10,10];
var LESSON_PARTS=[6,6,6,6,6,6,6,6,6,5,6,6,5,5,5,5,5,4,4,5,6,5,4,5,6,5,4,4,5,4,6,5,5,5,5,6,6,5,5,5];
function lessonMins(n){return LESSON_MINS[n-1]||8}
function lessonParts(n){return LESSON_PARTS[n-1]||5}
function lessonTimeLabel(n){return "~"+lessonMins(n)+" min \u00b7 "+lessonParts(n)+(isHi()?" hisse":" parts")}
var TD_CATEGORIES={"WhatsApp":"Chat","Instagram":"Social","Swiggy-style":"Food","Settings":"Utility",
 "Login":"Utility","YouTube":"Media","Spotify":"Media","Amazon":"Shopping","Gmail":"Utility",
 "Netflix":"Media","Calculator":"Utility","Notes":"Utility","Tasks":"Utility"};
var RESOURCES=[
 {title:"Zero to APK \u2014 The 21-Day Flutter Book",cat:"Book",kind:"PDF",price:"\u20b949"}];

var _uiPrefs=(function(){try{return JSON.parse(localStorage.getItem("ff_ui")||"{}")||{}}catch(e){return{}}})();
/* B1: last-read page per lesson, device-local in ff_ui only. Never
   sent to the server / progress payload. */
function normalizeProgress(d){d=d||{};return {lessonsDone:d.lessonsDone||{},
  quizzesPassed:d.quizzesPassed||{},quizHistory:d.quizHistory||{},
  dailyHistory:Array.isArray(d.dailyHistory)?d.dailyHistory:[],
  dailyPlan:d.dailyPlan||null,dailyQuiz:d.dailyQuiz||null}}
function readUi(){try{return JSON.parse(localStorage.getItem("ff_ui")||"{}")||{}}catch(e){return{}}}
/* Last known account progress, device-only UI cache (ff_ui). Home paints
   the real dashboard from this on the first frame instead of a guest
   Day-1 dashboard while Firebase + Firestore load behind it; the server
   copy replaces it as soon as it arrives and is the only source that
   can save. Cleared on logout / signed-out confirmation. */
var _progressCache=(function(){try{
  if(_uiPrefs&&_uiPrefs.auth&&_uiPrefs.auth.loggedIn&&
     _uiPrefs.progressCache&&_uiPrefs.progressCache.data)
    return normalizeProgress(_uiPrefs.progressCache.data);
}catch(e){}return null})();
var _progressFromCache=!!_progressCache,_dashSkeletonShown=false;
function cacheProgressUi(){
  try{saveUi({progressCache:{at:Date.now(),data:state.progress}})}catch(e){}
}
function savedLessonPage(num){var m=readUi().lessonPages||{};var p=parseInt(m[num],10);
 return (isFinite(p)&&p>=0)?p:0}
function savedLessonPageTotal(num){var m=readUi().lessonPageTotals||{};
 var p=parseInt(m[num],10);return (isFinite(p)&&p>0)?p:0}
function savedLessonResume(num){var ui=readUi(),r=(ui.lessonResume||{})[num];
 if(r&&isFinite(parseInt(r.page,10)))return r;
 return {page:savedLessonPage(num),total:savedLessonPageTotal(num),anchor:null,part:0}}
function lastOpenedLesson(){var n=parseInt(readUi().lastLesson,10);
 return (isFinite(n)&&n>=1&&n<=40)?n:0}
function persistLessonPage(num,page,total,anchor,part){
 try{var ui=readUi();var m=ui.lessonPages||{};
  /* Exact resume: cover, mid-lesson, last page and done lessons all
     keep the page the reader left on. Nothing resets it on reopen. */
  m[num]=page;ui.lessonPages=m;ui.lastLesson=num;
  if(total){var t=ui.lessonPageTotals||{};t[num]=total;ui.lessonPageTotals=t}
  var r=ui.lessonResume||{};
  r[num]={page:page,total:total||0,anchor:(anchor==null?null:anchor),
   part:part||0,lang:state.lang,at:Date.now()};
  ui.lessonResume=r;
  localStorage.setItem("ff_ui",JSON.stringify(ui))}catch(e){}}
function saveUi(patch){try{var ui={};
  try{ui=JSON.parse(localStorage.getItem("ff_ui")||"{}")||{}}catch(e){}
  for(var k in patch)ui[k]=patch[k];
  localStorage.setItem("ff_ui",JSON.stringify(ui));}catch(e){}}
var state={
  user:null, authReady:false, authUnavailable:false,
  progress:_progressCache||{lessonsDone:{},quizzesPassed:{},quizHistory:{},dailyHistory:[],dailyPlan:null,dailyQuiz:null},
  lang:(_uiPrefs.lang==="hi"?"hi":"en"),
  theme:(_uiPrefs.theme==="dark"||_uiPrefs.theme==="light")?_uiPrefs.theme:
    ((window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches)?"dark":"light"),
  lessonPage:0, tdSelected:"appbar", tdInstance:"", tdSheet:false, tdFilter:"All", resFilter:"All", resQuery:"",
  tdApp:null, tdScreen:null, tdNode:null,
  quiz:null, authMode:"login", authError:"", authOk:""
};
var auth=null, saveTimer=null;

function $(s,r){return (r||document).querySelector(s)}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){
  return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
/* lazy assets: lesson content, Hinglish quiz questions, teardown mocks */
var _assetCache={};
function loadScript(src){
  if(_assetCache[src])return _assetCache[src];
  _assetCache[src]=new Promise(function(resolve,reject){
    var s=document.createElement("script");
    s.src=src;s.onload=function(){resolve()};
    s.onerror=function(){delete _assetCache[src];reject(new Error(src))};
    document.head.appendChild(s);
  });
  return _assetCache[src];
}
function loadScriptOrdered(src){
  if(_assetCache[src])return _assetCache[src];
  _assetCache[src]=new Promise(function(resolve,reject){
    var s=document.createElement("script");
    s.src=src;s.async=false;
    s.onload=function(){resolve()};
    s.onerror=function(){delete _assetCache[src];reject(new Error(src))};
    document.head.appendChild(s);
  });
  return _assetCache[src];
}
function loadCss(href){
  if(_assetCache[href])return _assetCache[href];
  _assetCache[href]=new Promise(function(resolve,reject){
    var l=document.createElement("link");
    l.rel="stylesheet";l.href=href;
    l.onload=function(){resolve()};
    l.onerror=function(){delete _assetCache[href];reject(new Error(href))};
    document.head.appendChild(l);
  });
  return _assetCache[href];
}
function lessonData(num){
  if(num===1)return LESSON_ONE;
  if(typeof DATA==="undefined"||!DATA.lessons)return null;
  return DATA.lessons.filter(function(l){return l.num===num})[0]||null;
}
function ensureLesson(num){
  if(lessonData(num))return Promise.resolve();
  if(typeof DATA==="undefined")window.DATA={lessons:[]};
  if(!DATA.lessons)DATA.lessons=[];
  return loadScript("data-lesson-"+num+".js?v="+FF_V);
}
function ensureQuizHi(){
  /* Hinglish questions ship inside data-core.js (questions_hi) */
  return Promise.resolve();
}
function ensureTeardowns(){
  if(window.FF_TD)return Promise.resolve();
  return Promise.all([
    loadCss("data-teardowns.css?v="+FF_V),
    loadScript("data-teardowns.js?v="+FF_V)]);
}
function lessonByNum(n){return LESSONS.filter(function(l){return l.num===n})[0]}
function quizByLesson(n){var l=lessonByNum(n);return l?QUIZZES.filter(function(q){return q.id===l.quizId})[0]:null}
function phaseOf(n){return PHASES.filter(function(p){return n>=p.from&&n<=p.to})[0]}
function isDone(l){return !!state.progress.lessonsDone[l.id]}
function quizPassed(q){return !!state.progress.quizzesPassed[q.id]}
function lessonsDoneCount(){return LESSONS.filter(isDone).length}
function quizzesPassedCount(){return QUIZZES.filter(quizPassed).length}
function rankDoneCount(){return LESSONS.filter(function(l){
  var q=QUIZZES.filter(function(x){return x.id===l.quizId})[0];
  return isDone(l)&&q&&quizPassed(q)}).length}
function rankIndex(){var d=rankDoneCount(),i=0;
  RANKS.forEach(function(r,idx){if(d>=r[1])i=idx});return i}
function currentLesson(){return LESSONS.filter(function(l){return !isDone(l)})[0]||null}
function isLocked(num){return false} /* all lessons and quizzes unlocked for everyone */
function userName(){if(!state.user)return "";
  return (state.user.displayName||(state.user.email?state.user.email.split("@")[0]:"Learner")).trim()}
/* Cached auth UI: only the last signed-in display name + initial (never
   tokens or passwords), kept in the ff_ui device-UI key. A reload paints
   the profile chip from this instantly instead of flashing "Log in" while
   Firebase lazy-loads; Firebase still confirms the real session behind it
   and a signed-out result clears the cache (see onAuthStateChanged). */
var _cachedAuth=(function(){
  try{var ui=JSON.parse(localStorage.getItem("ff_ui")||"{}");
    if(ui&&ui.auth&&ui.auth.loggedIn&&ui.auth.name){
      var n=String(ui.auth.name);
      return {name:n,initial:String(ui.auth.initial||n.charAt(0)||"L").toUpperCase()};
    }
  }catch(e){}
  return null;
})();
var _authGuestConfirmed=false;
function _writeAuthCache(name){
  _cachedAuth=name?{name:name,initial:(name.charAt(0)||"L").toUpperCase()}:null;
  try{
    var ui={};
    try{ui=JSON.parse(localStorage.getItem("ff_ui")||"{}")||{}}catch(e){}
    if(_cachedAuth)ui.auth={name:_cachedAuth.name,initial:_cachedAuth.initial,loggedIn:true};
    else{delete ui.auth;delete ui.progressCache;_progressFromCache=false}
    localStorage.setItem("ff_ui",JSON.stringify(ui));
  }catch(e){}
}
function cacheAuthUi(){if(state.user)_writeAuthCache(userName()||"Learner")}
function clearAuthUiCache(){_writeAuthCache(null)}
/* Name for the header/slide-menu: the real user once Firebase confirms,
   otherwise the cached name until Firebase says the session is gone. */
function headerAuthName(){
  if(state.user)return userName();
  if(_cachedAuth&&!_authGuestConfirmed)return _cachedAuth.name;
  return "";
}
/* Account-shaped UI (dashboard stats/topics/plan) may paint from the
   cached login + cached progress before Firebase confirms; saving
   still requires the real state.user everywhere it did before. */
function accountView(){
  return !!state.user||(!!_cachedAuth&&!_authGuestConfirmed);
}
var LOCK_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
var SUN_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
var MOON_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>';


/* ---------- motion: fresh per-component animation helpers ---------- */
function reducedMotion(){return !!(window.matchMedia&&
  matchMedia("(prefers-reduced-motion: reduce)").matches)}
var _pendingPill=null,_pillSnapshot={},_animCardsNext=false,_quizSwapNext=false,
    _quizJustAnswered=false,_resultNext=false,_tdPanelNext=false,
    _tdScreenNext=false,_authSwapNext=false,_bookLangNext=false,
    _tdSheetWasOpen=false,_prevProgress=null;
function pillGroupKind(group){
  if(!group)return "";
  if(group.classList.contains("filter-row"))return "filter";
  if(group.classList.contains("lang-toggle"))return "lang";
  if(group.classList.contains("td-screen-tabs"))return "td-tabs";
  return "";
}
function capturePill(btn){
  if(!btn||reducedMotion()){_pendingPill=null;return}
  /* Glider must start where it VISUALLY is now, not at the clicked pill
     and not at the previous button if a slide is still in flight
     (rapid clicks: the button rect is the slide target, the glider
     rect is where the white/black pill actually is on screen). */
  var group=btn.closest?btn.closest(".filter-row,.lang-toggle,.td-screen-tabs"):null;
  var prev=group?group.querySelector(".active"):null;
  if(!prev||prev===btn){_pendingPill=null;return}
  var glider=group.querySelector(".pill-glider");
  var r=(glider||prev).getBoundingClientRect();
  _pendingPill={text:btn.textContent.trim(),kind:pillGroupKind(group),
    x:r.left,y:r.top,w:r.width,h:r.height,t:Date.now(),
    scroll:group.scrollLeft};
}
function setupPillGroup(group){
  var keepScroll=group.scrollLeft;
  var active=group.querySelector(".active");
  if(!active){group.classList.remove("has-glider");return}
  var pending=null;
  if(_pendingPill&&_pendingPill.kind===pillGroupKind(group)&&
     _pendingPill.text===active.textContent.trim()){
    /* Expire stale captures (failed render): a slide replayed long
       after the click from a dead position reads as a glitch. Async
       language data can take a while on a slow network, so the
       window is generous; the kind+text match keeps it scoped. */
    if(Date.now()-_pendingPill.t<8000&&!reducedMotion())pending=_pendingPill;
    _pendingPill=null;
  }
  if(!pending){
    /* Same-route async re-render (progress/auth/lazy data landing
       mid-slide) recreates the group; render() snapshots the live
       glider position so the slide continues instead of snapping. */
    var snap=_pillSnapshot[pillGroupKind(group)];
    if(snap&&snap.text===active.textContent.trim()&&
       Date.now()-snap.t<1500&&!reducedMotion())pending=snap;
    delete _pillSnapshot[pillGroupKind(group)];
  }
  /* Live group re-setup (resize, font ready, enhanceMotion re-run):
     keep the existing glider. Destroying and recreating it at the
     target is what cut the animation short whenever a resize or an
     unrelated re-render landed mid-slide. Retarget smoothly from
     wherever it visually is. */
  var existing=group.querySelectorAll(".pill-glider");
  if(existing.length&&group.classList.contains("has-glider")&&!pending){
    Array.prototype.forEach.call(existing,function(g,i){
      if(i>0)g.parentNode.removeChild(g)});
    var cur=existing[0],cr=cur.getBoundingClientRect(),
        ar=active.getBoundingClientRect();
    var off=Math.abs(cr.left-ar.left)>2||Math.abs(cr.width-ar.width)>2;
    if(off&&!reducedMotion()){
      group.classList.add("pill-sliding");
      cur.classList.add("sliding");
      void cur.offsetWidth;
      clearTimeout(cur._labelTimer);clearTimeout(cur._slideTimer);
      cur._labelTimer=setTimeout(function(){
        group.classList.remove("pill-sliding")},70);
      cur._slideTimer=setTimeout(function(){
        cur.classList.remove("sliding")},340);
    }
    cur.style.width=active.offsetWidth+"px";
    cur.style.height=active.offsetHeight+"px";
    cur.style.transform="translate("+active.offsetLeft+"px,"+
      active.offsetTop+"px)";
    return;
  }
  /* Single glider per group, even if enhanceMotion re-runs on live DOM. */
  Array.prototype.forEach.call(existing,
    function(g){g.parentNode.removeChild(g)});
  group.classList.remove("pill-sliding");
  var glider=document.createElement("span");
  glider.className="pill-glider";glider.setAttribute("aria-hidden","true");
  group.insertBefore(glider,group.firstChild);
  /* has-glider (+pill-sliding) go on BEFORE any layout read in
     enhanceMotion, so the fresh active button never commits its
     opaque .active background and then fades it out over the glider
     (the white-edge remnant). CSS also drops bg/border transitions
     on pill buttons, so this holds even if an earlier bind forced
     a reflow. */
  group.classList.add("has-glider");
  /* Connected bar scrolls-x inside the outer pill: restore where the
     user had it scrolled (captured on click / live re-setup), else
     centre the active pill so it is never off-screen on entry. */
  if(pending&&pending.scroll!=null)group.scrollLeft=pending.scroll;
  else if(keepScroll)group.scrollLeft=keepScroll;
  else if(group.scrollWidth>group.clientWidth)
    group.scrollLeft=Math.max(0,
      active.offsetLeft-(group.clientWidth-active.offsetWidth)/2);
  var r=active.getBoundingClientRect();
  var dx=pending?pending.x-r.left:0,dy=pending?pending.y-r.top:0;
  var slide=!!pending&&(Math.abs(dx)>2||Math.abs(dy)>2||
    Math.abs(pending.w-r.width)>2);
  if(slide)group.classList.add("pill-sliding");
  /* Animate width + transform (like the nav glider), never scaleX:
     scaleX stretches the pill's corner radius and its right edge
     overhangs the target button while it shrinks. */
  glider.style.width=(slide?pending.w:active.offsetWidth)+"px";
  glider.style.height=active.offsetHeight+"px";
  glider.style.transform="translate("+(active.offsetLeft+(slide?dx:0))+"px,"+
    (active.offsetTop+(slide?dy:0))+"px)";
  if(slide){
    void glider.offsetWidth; /* commit start geometry, then transition */
    glider.classList.add("sliding");
    glider.style.width=active.offsetWidth+"px";
    glider.style.transform="translate("+active.offsetLeft+"px,"+
      active.offsetTop+"px)";
    /* Label stays readable (ink) until the glider is mostly under it,
       then colour transitions to the on-glider colour. */
    glider._labelTimer=setTimeout(function(){
      group.classList.remove("pill-sliding")},70);
    glider._slideTimer=setTimeout(function(){
      glider.classList.remove("sliding")},340);
  }
}
function positionNavGlider(animate){
  var nav=$("#nav-links");if(!nav)return;
  var gliders=nav.querySelectorAll(".nav-glider");
  Array.prototype.forEach.call(gliders,function(g,i){
    if(i>0)g.parentNode.removeChild(g)});
  var glider=gliders[0];
  if(!glider){
    glider=document.createElement("span");
    glider.className="nav-glider";glider.setAttribute("aria-hidden","true");
    nav.insertBefore(glider,nav.firstChild);
    nav.classList.add("has-glider");
    animate=false;
  }
  var active=nav.querySelector("a.active");
  /* A resize/font/theme re-place landing mid-slide must retarget the
     running slide, not snap it to the end. */
  if(!animate&&glider.getAnimations&&glider.getAnimations().some(
       function(a){return a.playState==="running"}))animate=true;
  if(animate){
    /* no-anim may still be pending removal from a resize/font/theme
       re-place a frame ago; leaving it on made this switch jump with
       no animation. Commit current geometry, re-enable, then move. */
    if(nav.classList.contains("no-anim")){
      void glider.offsetWidth;
      nav.classList.remove("no-anim");
      void glider.offsetWidth;
    }
    if(!active){glider.style.opacity="0";return}
    glider.style.opacity="1";
    glider.style.width=active.offsetWidth+"px";
    glider.style.transform="translateX("+active.offsetLeft+"px)";
    return;
  }
  /* Non-animated placement (first paint, resize) must actually disable
     the transition first, or the glider lags/slides to its new spot. */
  nav.classList.add("no-anim");
  if(!active){glider.style.opacity="0"}
  else{
    glider.style.opacity="1";
    glider.style.width=active.offsetWidth+"px";
    glider.style.transform="translateX("+active.offsetLeft+"px)";
  }
  void glider.offsetWidth;
  requestAnimationFrame(function(){requestAnimationFrame(function(){
    nav.classList.remove("no-anim")})});
}
window.addEventListener("resize",function(){
  Array.prototype.forEach.call(document.querySelectorAll(
    ".filter-row,.lang-toggle,.td-screen-tabs"),setupPillGroup);
  positionNavGlider(false)});
/* Font swap after boot: gliders positioned with fallback metrics are
   offset once IBM Plex lands (gate hides paint, not layout). Re-place
   them, no animation, when fonts are ready. */
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){
  Array.prototype.forEach.call(document.querySelectorAll(
    ".filter-row,.lang-toggle,.td-screen-tabs"),setupPillGroup);
  positionNavGlider(false);
});
function animateProgress(routeChanged){
  var fills=document.querySelectorAll(
    ".progress-fill,.c-fill,.banner-fill");
  Array.prototype.forEach.call(fills,function(f,i){
    var target=f.style.width;
    if(!target)return;
    var from=routeChanged?"0%":(_prevProgress&&_prevProgress[i]!=null
      ?_prevProgress[i]:null);
    if(from==null||from===target||reducedMotion())return;
    f.style.width=from;
    requestAnimationFrame(function(){requestAnimationFrame(function(){
      f.style.width=target})});
  });
  var rankFill=document.querySelector(".rank-path .fill");
  if(rankFill&&routeChanged&&!reducedMotion()){
    var h=rankFill.style.height;
    rankFill.style.height="0px";
    requestAnimationFrame(function(){requestAnimationFrame(function(){
      rankFill.style.height=h})});
  }
}
function countUpScore(){
  var el=document.querySelector(".result .score");
  if(!el||reducedMotion())return;
  var m=el.textContent.match(/^(\d+)\s*\/\s*(\d+)$/);
  if(!m)return;
  var target=parseInt(m[1],10),total=m[2],t0=performance.now(),dur=450;
  function step(t){
    var k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);
    el.textContent=Math.round(target*e)+" / "+total;
    if(k<1)requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
function animateDashboard(routeEntered){
  var bars=document.querySelectorAll("[data-dash-bar]"),
      ring=document.querySelector("[data-dash-ring]"),
      counts=document.querySelectorAll("[data-dash-count]");
  if(!bars.length&&!ring&&!counts.length)return;
  if(!routeEntered||reducedMotion())return; /* final values already rendered */
  var ringFill=ring?ring.querySelector(".dash-ring-fill"):null,
      ringC=339.292,ringTarget=0;
  if(ringFill)ringTarget=ringC*(1-Math.min(100,Math.max(0,
      parseFloat(ring.getAttribute("data-dash-ring"))||0))/100);
  Array.prototype.forEach.call(counts,function(el){
    el.innerHTML="0"+(el.getAttribute("data-dash-suffix")||"")+
      (el.getAttribute("data-dash-den")
        ?"<small>"+el.getAttribute("data-dash-den")+"</small>":"");
  });
  /* WAAPI, not CSS transitions: the bars render at their final width,
     so a same-frame 0->target style flip gets coalesced and never
     visibly animates. Explicit keyframes always run from 0. */
  Array.prototype.forEach.call(bars,function(bar,i){
    if(bar.animate)bar.animate(
      [{width:"0%"},{width:bar.getAttribute("data-dash-bar")+"%"}],
      {duration:950,delay:i*55,easing:"cubic-bezier(.22,1,.36,1)",
       fill:"backwards"});
  });
  if(ringFill&&ringFill.animate)ringFill.animate(
    [{strokeDashoffset:ringC},{strokeDashoffset:ringTarget}],
    {duration:950,easing:"cubic-bezier(.22,1,.36,1)",fill:"backwards"});
  requestAnimationFrame(function(){requestAnimationFrame(function(){
    var t0=performance.now(),dur=950;
    function step(t){
      var k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);
      Array.prototype.forEach.call(counts,function(el){
        if(!el.isConnected)return;
        var target=parseFloat(el.getAttribute("data-dash-count"))||0;
        el.innerHTML=Math.round(target*e)+
          (el.getAttribute("data-dash-suffix")||"")+
          (el.getAttribute("data-dash-den")
            ?"<small>"+el.getAttribute("data-dash-den")+"</small>":"");
      });
      if(k<1)requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  })});
}
function enhanceMotion(routeChanged,routeEntered){
  /* Pill groups first: positionNavGlider reads layout, and that forced
     reflow must not commit the fresh active pill's opaque background
     before has-glider makes it transparent (white remnant fade). */
  Array.prototype.forEach.call(document.querySelectorAll(
    ".filter-row,.lang-toggle,.td-screen-tabs"),setupPillGroup);
  positionNavGlider(true);
  var app=$("#app");
  if(routeChanged){
    app.classList.add("anim-cards");
    app.classList.remove("anim-cards-soft");
    Array.prototype.forEach.call(app.querySelectorAll(
      ".mini-card,.c-card,.task-row,.stat,.c-node,.rank-step"),function(el,i){
      el.style.setProperty("--i",Math.min(i,8))});
  }else if(_animCardsNext){
    /* Filter switch is not a page entry: no opacity-0 ghost stagger,
       just a short subtle settle (see .anim-cards-soft). */
    app.classList.remove("anim-cards");
    app.classList.add("anim-cards-soft");
  }else{
    app.classList.remove("anim-cards");
    app.classList.remove("anim-cards-soft");
  }
  _animCardsNext=false;
  animateProgress(routeChanged);
  animateDashboard(routeEntered);
  if(_quizSwapNext){
    var qc=document.querySelector(".quiz-card");
    if(qc)qc.classList.add("quiz-swap");
    _quizSwapNext=false;
  }
  if(_resultNext){
    var res=document.querySelector(".result");
    if(res){res.classList.add("result-in");countUpScore()}
    _resultNext=false;
  }
  if(_tdPanelNext){
    var panel=$("#td-panel");
    if(panel){
      panel.scrollTop=0;
      var desc=panel.querySelector(".td-desc-panel");
      if(desc)desc.scrollTop=0;
      panel.classList.add("panel-swap");
      /* WA mobile: panel was recreated already-open, so replay the sheet slide */
      if(panel.classList.contains("sheet-open")&&!_tdSheetWasOpen&&
         window.innerWidth<=860&&!reducedMotion()){
        panel.classList.remove("sheet-open");
        void panel.offsetHeight;
        requestAnimationFrame(function(){panel.classList.add("sheet-open")});
      }
    }
    _tdPanelNext=false;
  }
  if(_tdScreenNext){
    var wrap=document.querySelector(".p-wrap");
    if(wrap)wrap.classList.add("td-screen-swap");
    _tdScreenNext=false;
  }
  if(_authSwapNext){
    var ac=document.querySelector(".auth-col");
    if(ac)ac.classList.add("auth-swap");
    _authSwapNext=false;
  }
  if(_bookLangNext){
    var bc=document.querySelector(".book-col");
    if(bc)bc.classList.add("book-lang-swap");
    _bookLangNext=false;
  }
}

var toastTimer=null;
function toast(msg){var t=$("#toast");t.textContent=msg;
  t.classList.remove("show");void t.offsetHeight;t.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove("show")},2600)}

var _modalTimer=null,_modalReturn=null;
function modalFocusables(){
  return Array.prototype.filter.call(
    $("#modal-box").querySelectorAll(
      "button:not([disabled]),input:not([disabled]),a[href]"),
    function(el){return el.offsetParent!==null})}
function showModal(html){var v=$("#modal-veil");clearTimeout(_modalTimer);
  if(!v.classList.contains("show"))_modalReturn=document.activeElement;
  v.classList.remove("closing");$("#modal-box").innerHTML=html;
  v.classList.remove("show");void v.offsetHeight;v.classList.add("show");
  var first=$("#m-cancel")||$("#pf-hist-close")||modalFocusables()[0];
  if(first)first.focus({preventScroll:true})}
function hideModal(){var v=$("#modal-veil");
  if(!v.classList.contains("show")){$("#modal-box").className="modal";return}
  v.classList.add("closing");
  clearTimeout(_modalTimer);
  _modalTimer=setTimeout(function(){v.classList.remove("show","closing");
    $("#modal-box").className="modal";
    if(_modalReturn&&document.contains(_modalReturn))
      _modalReturn.focus({preventScroll:true});
    _modalReturn=null},reducedMotion()?0:160)}
$("#modal-veil").addEventListener("click",function(e){if(e.target===this)hideModal()});
document.addEventListener("keydown",function(e){
  if(e.key!=="Tab"||!$("#modal-veil").classList.contains("show"))return;
  var list=modalFocusables();
  if(!list.length){e.preventDefault();return}
  var first=list[0],last=list[list.length-1];
  if(e.shiftKey&&document.activeElement===first){
    e.preventDefault();last.focus({preventScroll:true})}
  else if(!e.shiftKey&&document.activeElement===last){
    e.preventDefault();first.focus({preventScroll:true})}
  else if(list.indexOf(document.activeElement)<0){
    e.preventDefault();first.focus({preventScroll:true})}});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"){hideModal();closeSearch();closeMenu();
    if(window.innerWidth<=860&&typeof closeTdSheet==="function")closeTdSheet()}});

function loginPrompt(title,msg){
  showModal("<h2>"+esc(title)+"</h2><p>"+esc(msg)+"</p>"+
   '<div class="modal-actions"><button class="btn btn-quiet" id="m-cancel">Not now</button>'+
   '<button class="btn" id="m-login">Log in</button></div>');
  $("#m-cancel").onclick=hideModal;
  $("#m-login").onclick=function(){hideModal();location.hash="#/profile"};
}

/* ---------- theme ---------- */
function applyTheme(){document.documentElement.setAttribute("data-theme",state.theme);
  $("#theme-btn").innerHTML=state.theme==="dark"?SUN_SVG:MOON_SVG;
  $("#theme-btn").setAttribute("aria-label",state.theme==="dark"?"Switch to light theme":"Switch to dark theme");
  var st=$("#slide-theme");
  if(st){st.querySelector(".slide-theme-icon").innerHTML=
      state.theme==="dark"?SUN_SVG:MOON_SVG;
    st.querySelector(".slide-theme-label").textContent=
      state.theme==="dark"?"Light theme":"Dark theme";
    st.setAttribute("aria-label",state.theme==="dark"?"Switch to light theme":"Switch to dark theme")}}
function toggleTheme(){
  state.theme=state.theme==="dark"?"light":"dark";
  saveUi({theme:state.theme});
  var root=document.documentElement,b=$("#theme-btn");
  function swap(){applyTheme();
    b.classList.remove("theme-pop");void b.offsetHeight;
    b.classList.add("theme-pop");positionNavGlider(false)}
  if(reducedMotion()){swap();return}
  /* Add the cross-fade class first and let it paint, then flip the theme
     two frames later — adding class + theme in the same frame never
     transitions, which is why the switch used to snap. */
  root.classList.add("theme-anim");
  void root.offsetHeight;
  requestAnimationFrame(function(){requestAnimationFrame(function(){
    swap();
    setTimeout(function(){root.classList.remove("theme-anim")},360);
  })});
}
$("#theme-btn").addEventListener("click",toggleTheme);
$("#slide-theme").addEventListener("click",toggleTheme);

/* ---------- nav ---------- */
var NAV=[["#/home","Home"],["#/lessons","Lessons"],["#/quizzes","Quizzes"],
 ["#/teardowns","Teardowns"],["#/resources","Resources"]];
function renderNav(route){
  function isActive(n){
    var key=n[0].slice(2);
    return (route===key)||(key==="lessons"&&route==="lesson")||
      (key==="quizzes"&&route==="quiz")||(key==="teardowns"&&route==="teardown");
  }
  ["#nav-links","#slide-links"].forEach(function(sel){
    var box=$(sel);
    if(!box.querySelector("a")){
      box.innerHTML=NAV.map(function(n){
        return '<a href="'+n[0]+'">'+n[1]+"</a>"}).join("");
      Array.prototype.forEach.call(box.querySelectorAll("a"),function(a,i){
        a.style.setProperty("--i",i)});
    }
    Array.prototype.forEach.call(box.querySelectorAll("a"),function(a,i){
      var on=isActive(NAV[i]);
      a.classList.toggle("active",on);
      if(on)a.setAttribute("aria-current","page");
      else a.removeAttribute("aria-current");
    });
  });
  renderAuthArea();
}
var _authSig="";
function renderAuthArea(){
  var name=headerAuthName();
  var sig=name?("u:"+name):"guest";
  if(sig===_authSig&&$("#auth-area").innerHTML)return;
  _authSig=sig;
  var area=$("#auth-area"),foot=$("#slide-foot");
  /* c-22: chip/login nav ke neeche, theme row se pehle —
     beech ki khaali jagah khatam (CSS .slide-foot margin) */
  var acts=$(".slide-actions");
  if(acts&&foot.parentNode&&foot.nextSibling!==acts)
    foot.parentNode.insertBefore(foot,acts);
  if(name){
    var initial=name.charAt(0).toUpperCase()||"L";
    area.innerHTML='<a class="name-chip" href="#/profile" aria-label="Open profile">'+
      '<span class="avatar" aria-hidden="true">'+esc(initial)+'</span>'+
      '<span class="nname">'+esc(name)+'</span></a>';
    foot.innerHTML='<a class="slide-profile" href="#/profile">'+
      '<span class="avatar" aria-hidden="true">'+esc(initial)+'</span>'+
      '<span class="slide-profile-name">'+esc(name)+'</span>'+
      '<span class="slide-profile-go">Profile</span></a>';
  }else{
    area.innerHTML='<a class="login-pill" href="#/profile">Log in</a>';
    foot.innerHTML='<a class="login-pill" href="#/profile">Log in</a>';
  }
}
function confirmLogout(){
  showModal("<h2>Log out?</h2><p>Your progress stays saved on your account. You can log back in any time.</p>"+
   '<div class="modal-actions"><button class="btn btn-quiet" id="m-cancel">Stay logged in</button>'+
   '<button class="btn" id="m-logout">Log out</button></div>');
  $("#m-cancel").onclick=hideModal;
  $("#m-logout").onclick=function(){
    var b=$("#m-logout");b.disabled=true;b.textContent="Logging out…";
    if(auth){auth.signOut().then(function(){_authGuestConfirmed=true;
        clearAuthUiCache();hideModal();toast("Logged out.")})
      .catch(function(){hideModal();toast("Could not log out. Try again.")})}
    else{hideModal()}
  };
}
var _menuTimer=null;
function openMenu(){
  var m=$("#slide-menu");clearTimeout(_menuTimer);
  m.hidden=false;m.style.transform="";m.style.transition="";$("#menu-veil").style.opacity="";$("#menu-veil").style.transition="";
  $("#menu-btn").setAttribute("aria-expanded","true");
  document.body.classList.add("menu-open");
  requestAnimationFrame(function(){requestAnimationFrame(function(){
    m.classList.add("show");$("#menu-veil").classList.add("show");
    var c=$("#menu-close");if(c)c.focus({preventScroll:true});
  })});
}
function closeMenu(){
  var m=$("#slide-menu");if(m.hidden)return;
  m.classList.remove("show");$("#menu-veil").classList.remove("show");
  $("#menu-btn").setAttribute("aria-expanded","false");
  document.body.classList.remove("menu-open");
  if(m.contains(document.activeElement))$("#menu-btn").focus({preventScroll:true});
  clearTimeout(_menuTimer);
  _menuTimer=setTimeout(function(){
    if(!m.classList.contains("show")){m.hidden=true;m.style.transform="";m.style.transition=""}
  },reducedMotion()?0:300);
}
$("#menu-btn").addEventListener("click",function(){
  if($("#slide-menu").classList.contains("show"))closeMenu();else openMenu()});
$("#menu-close").addEventListener("click",closeMenu);
$("#menu-veil").addEventListener("click",closeMenu);
$("#slide-menu").addEventListener("click",function(e){if(e.target.closest("a"))closeMenu()});
/* Swipe left on the menu (or backdrop) closes it, following the finger.
   Transform/opacity only, rAF-throttled: no layout reads during the drag,
   so rapid open/close/swipe stays on the compositor at 60fps. */
(function(){
  var sx=0,sy=0,dx=0,lastX=0,lastT=0,vel=0,dragging=false,decided=false,raf=0,width=300;
  var menu=$("#slide-menu"),veil=$("#menu-veil");
  function paint(){
    raf=0;
    menu.style.transform="translate3d("+dx+"px,0,0)";
    veil.style.opacity=String(Math.max(0,Math.min(1,1+dx/width)));
  }
  function start(e){var t=e.touches[0];sx=t.clientX;sy=t.clientY;dx=0;
    lastX=sx;lastT=performance.now();vel=0;dragging=true;decided=false;
    width=menu.offsetWidth||300}
  function move(e){
    if(!dragging)return;var t=e.touches[0];
    var mx=t.clientX-sx,my=t.clientY-sy;
    if(!decided){
      if(Math.abs(mx)<8&&Math.abs(my)<8)return;
      decided=true;
      if(Math.abs(my)>Math.abs(mx)){dragging=false;return}
      menu.style.transition="none";veil.style.transition="none";
    }
    dx=Math.min(0,mx);
    var now=performance.now();
    if(now>lastT)vel=(t.clientX-lastX)/(now-lastT);
    lastX=t.clientX;lastT=now;
    if(!raf)raf=requestAnimationFrame(paint);
    if(e.cancelable)e.preventDefault();
  }
  function end(){
    if(!dragging)return;dragging=false;
    if(raf){cancelAnimationFrame(raf);raf=0}
    menu.style.transition="";veil.style.transition="";veil.style.opacity="";
    if(dx<-56||vel<-0.45){menu.style.transform="";closeMenu()}
    else menu.style.transform="";
    dx=0;vel=0;
  }
  [menu,veil].forEach(function(el){
    el.addEventListener("touchstart",start,{passive:true});
    el.addEventListener("touchmove",move,{passive:false});
    el.addEventListener("touchend",end,{passive:true});
    el.addEventListener("touchcancel",end,{passive:true});
  });
  window.addEventListener("resize",function(){
    if(window.innerWidth>1080)closeMenu()});
})();
/* ---------- search ---------- */
var _searchTimer=null,_searchIdx=-1;
function searchScope(){
  var r=parseRoute();
  if(r.name==="lessons"||r.name==="lesson")return "lessons";
  if(r.name==="quizzes"||r.name==="quiz")return "quizzes";
  if(r.name==="teardowns"||r.name==="teardown")return "teardowns";
  if(r.name==="resources")return "resources";
  return "all";
}
function searchPlaceholder(scope){return {lessons:"Search lessons",quizzes:"Search quizzes",teardowns:"Search teardowns",resources:"Search resources",all:"Search lessons, quizzes\u2026"}[scope]}
function openSearch(){var o=$("#search-overlay");clearTimeout(_searchTimer);
  o.classList.remove("closing");o.classList.add("show","fresh");
  var i=$("#search-input");i.value="";
  i.placeholder=searchPlaceholder(searchScope());
  i.setAttribute("aria-label",i.placeholder);
  renderSearch("");
  setTimeout(function(){o.classList.remove("fresh")},500);
  setTimeout(function(){i.focus()},30)}
function closeSearch(){var o=$("#search-overlay");
  if(!o.classList.contains("show"))return;
  o.classList.add("closing");
  clearTimeout(_searchTimer);
  _searchTimer=setTimeout(function(){o.classList.remove("show","closing")},
    reducedMotion()?0:160)}
$("#search-btn").addEventListener("click",openSearch);

$("#search-overlay").addEventListener("click",function(e){if(e.target===this)closeSearch()});
$("#search-input").addEventListener("input",function(){renderSearch(this.value)});
function setSearchIdx(i){
  var btns=$("#search-results").querySelectorAll("button[data-href],button[data-resource-open]");
  if(!btns.length){_searchIdx=-1;return}
  _searchIdx=((i%btns.length)+btns.length)%btns.length;
  Array.prototype.forEach.call(btns,function(b,j){
    b.classList.toggle("sr-active",j===_searchIdx);
    b.setAttribute("aria-selected",j===_searchIdx?"true":"false")});
  if(btns[_searchIdx].scrollIntoView)
    btns[_searchIdx].scrollIntoView({block:"nearest"});
}
document.addEventListener("keydown",function(e){
  if((e.ctrlKey||e.metaKey)&&!e.altKey&&(e.key==="k"||e.key==="K")){
    e.preventDefault();openSearch();return}
  if(!$("#search-overlay").classList.contains("show"))return;
  if(e.key==="ArrowDown"){e.preventDefault();setSearchIdx(_searchIdx+1)}
  else if(e.key==="ArrowUp"){e.preventDefault();setSearchIdx(_searchIdx-1)}
  else if(e.key==="Enter"){
    var btns=$("#search-results").querySelectorAll("button[data-href],button[data-resource-open]");
    var b=btns[_searchIdx>=0?_searchIdx:0];
    if(b){e.preventDefault();b.click()}}
});
function renderSearch(q){
  q=q.trim().toLowerCase();var scope=searchScope(),items=[];
  function match(text){return !q||text.toLowerCase().indexOf(q)>=0}
  if(scope==="all"||scope==="lessons")
    LESSONS.forEach(function(l){if(match(l.title+" "+l.description+" "+lessonTitle(l)+" "+lessonDesc(l)+" lesson "+l.num))
      items.push({t:"Lesson "+l.num+": "+l.title,type:"Lesson",href:"#/lesson/"+l.num})});
  if(scope==="all"||scope==="quizzes")
    QUIZZES.forEach(function(qz,i){var l=LESSONS[i]||{};
      if(match(qz.title+" "+(l.title||"")+" "+(l.description||"")+" quiz "+(i+1)))
      items.push({t:"Quiz "+(i+1)+": "+(l.title||""),type:"Quiz",href:"#/quiz/"+(i+1)})});
  if(scope==="all"||scope==="teardowns")
    Object.keys(TEARDOWN_APPS).forEach(function(app){
      var screens=TEARDOWN_APPS[app].map(function(x){return x[1]}).join(" ");
      if(match(app+" "+(TD_CATEGORIES[app]||"")+" "+screens+" teardown"))
      items.push({t:app+" teardown",type:"Teardown",href:"#/teardown/"+encodeURIComponent(app)})});
  if(scope==="all"||scope==="resources")
    RESOURCES.forEach(function(r){if(match(r.title+" "+r.cat+" "+r.kind+" resource"))
      items.push({t:r.title,type:"Resource",resource:r.title})});
  items=items.slice(0,14);_searchIdx=-1;
  $("#search-results").innerHTML=(items.length?
    '<div class="sr-label">'+(q?"Results":"Browse all")+"</div>"+
    items.map(function(it,i){
    var attr=it.resource?'data-resource-open="'+esc(it.resource)+'"':'data-href="'+it.href+'"';
    return '<button style="--i:'+Math.min(i,8)+'" '+attr+'><span class="sr-title">'+esc(it.t)+
      '</span><span class="sr-type">'+it.type+"</span></button>"}).join("")
    :'<div class="search-empty"><p class="empty" style="padding:18px 12px">' +"No matches."+'</p></div>');
  Array.prototype.forEach.call($("#search-results").querySelectorAll("button[data-href],button[data-resource-open]"),function(b,i){
    b.onclick=function(){closeSearch();
      if(b.getAttribute("data-resource-open"))openResource(b.getAttribute("data-resource-open"));
      else location.hash=b.getAttribute("data-href")};
    b.onmouseenter=function(){setSearchIdx(i)}});
}

/* ---------- home ---------- */
function rankPathHtml(){
  var ri=rankIndex(),d=rankDoneCount();
  var rows=RANKS.map(function(r,i){
    var cls=i<ri?"done":i===ri?"current":"";
    var right=i===ri?'<span class="here">You are here</span>'
      :'<span class="rneed">'+(r[1]===0?T("Starting rank","Shuruaati rank"):r[1]+T(" lessons with quizzes"," lessons, quiz ke saath"))+"</span>";
    return '<div class="rank-step '+cls+'"><span class="node" aria-hidden="true"></span>'+
      '<span class="rname">'+r[0]+"</span>"+right+"</div>"}).join("");
  var pct=RANKS.length>1?(ri/(RANKS.length-1))*100:0;
  return '<div class="rank-path"><span class="fill" style="height:calc('+
    pct+'% )" aria-hidden="true"></span>'+rows+"</div>";
}
function statusPill(l,curNum){
  if(isDone(l))return '<span class="pill pill-current">Done</span>';
  if(l.num===curNum)return '<span class="pill pill-current">'+statusLabel("Current")+'</span>';
  if(isLocked(l.num))return '<span class="pill pill-locked">'+LOCK_SVG+statusLabel("Locked")+"</span>";
  return "";
}
/* ---------- dashboard + Today's Plan ----------
   Plan snapshot is generated once per local calendar day from real
   progress and kept for that date, so finishing a task ticks it in
   place instead of the plan reshuffling to the next lesson. Next day
   a fresh snapshot is generated. Logged-in snapshot + daily-quiz
   completion live in the server progress payload; guest Day 1 plan
   and guest activity live only in ff_ui on this device (plan ticks
   only, never course progress). Completion is always derived from
   real data: lesson marked done, quiz attempt timestamped today,
   daily quiz recorded today. */
function todayKey(d){d=d||new Date();var m=d.getMonth()+1,day=d.getDate();
  return d.getFullYear()+"-"+(m<10?"0":"")+m+"-"+(day<10?"0":"")+day}
function quizBest(num){var l=lessonByNum(num);if(!l)return null;
  var h=state.progress.quizHistory[l.quizId]||[];
  if(!h.length)return null;
  return Math.max.apply(null,h.map(function(x){return x.pct||0}))}
function topicScores(){
  return LESSONS.map(function(l){return {num:l.num,title:l.title,best:quizBest(l.num)}})
    .filter(function(t){return t.best!=null});
}
function planActivity(){
  var a=readUi().planActivity||{};
  if(a.date!==todayKey())a={date:todayKey(),lessonsEnd:{},quizzes:{},daily:null};
  if(!a.lessonsEnd)a.lessonsEnd={};if(!a.quizzes)a.quizzes={};
  return a;
}
function savePlanActivity(a){saveUi({planActivity:a})}
function recordGuestLessonEnd(num){
  if(state.user)return;var a=planActivity();a.lessonsEnd[num]=true;savePlanActivity(a);
}
function recordQuizActivity(s,score,total,pct){
  var rec={date:todayKey(),score:score,total:total,pct:pct,at:Date.now()};
  if(s.daily){
    if(state.user){state.progress.dailyQuiz=rec;saveProgress()}
    else{var a=planActivity();a.daily=rec;savePlanActivity(a)}
  }else if(!state.user){
    var a2=planActivity();a2.quizzes[s.num]=rec;savePlanActivity(a2);
  }
}
function generateTodayPlan(){
  var tasks=[];
  if(!accountView()){
    tasks.push({type:"lesson",num:1},{type:"quiz",num:1},{type:"daily",num:planDailyNum()});
    return {date:todayKey(),tasks:tasks};
  }
  var cur=currentLesson();
  if(cur)tasks.push({type:"lesson",num:cur.num});
  var quizNum=null;
  if(cur&&!quizPassed(quizByLesson(cur.num)))quizNum=cur.num;
  else{var open=LESSONS.filter(function(l){return !quizPassed(quizByLesson(l.num))})[0];
    if(open)quizNum=open.num}
  if(quizNum)tasks.push({type:"quiz",num:quizNum});
  var weak=topicScores().filter(function(t){return t.best<PASS_PERCENT})
    .sort(function(a,b){return a.best-b.best||a.num-b.num})
    .filter(function(t){return t.num!==quizNum})[0];
  if(weak)tasks.push({type:"revise",num:weak.num});
  tasks.push({type:"daily",num:planDailyNum()});
  return {date:todayKey(),tasks:tasks};
}
function ensureTodayPlan(){
  /* Cached login but Firebase has not confirmed yet: plan from the
     cached progress (today's stored snapshot if there is one), never
     persist anything over the account's plan. */
  if(!state.user&&_cachedAuth&&!_authGuestConfirmed){
    var cachedPlan=state.progress.dailyPlan;
    if(cachedPlan&&cachedPlan.date===todayKey()&&cachedPlan.tasks&&
       cachedPlan.tasks.length)return cachedPlan;
    return generateTodayPlan();
  }
  var stored=state.user?state.progress.dailyPlan:readUi().dailyPlan;
  if(stored&&stored.date===todayKey()&&stored.tasks&&stored.tasks.length)return stored;
  var plan=generateTodayPlan();
  if(state.user){state.progress.dailyPlan=plan;saveProgress()}
  else saveUi({dailyPlan:plan});
  return plan;
}
function quizAttemptToday(num){
  var l=lessonByNum(num);if(!l)return null;
  var start=new Date();start.setHours(0,0,0,0);
  var h=(state.progress.quizHistory[l.quizId]||[])
    .filter(function(x){return (x.at||0)>=start.getTime()});
  return h.length?h[h.length-1]:null;
}
function planTaskState(task){
  var l=lessonByNum(task.num);
  if(task.type==="lesson"){
    var done=accountView()?isDone(l):!!planActivity().lessonsEnd[task.num];
    return {done:done,detail:done?"Done":null};
  }
  if(task.type==="quiz"||task.type==="revise"){
    if(accountView()){var att=quizAttemptToday(task.num);
      return {done:!!att,detail:att?("Done · "+att.pct+"%"):null}}
    var g=planActivity().quizzes[task.num];
    return {done:!!g,detail:g?("Done · "+g.pct+"%"):null};
  }
  if(task.type==="daily"){
    var d=accountView()?state.progress.dailyQuiz:planActivity().daily;
    var ok=!!(d&&d.date===todayKey());
    return {done:ok,detail:ok?("Done · "+d.score+"/"+d.total):null};
  }
  return {done:false,detail:null};
}
function lastActivityText(){
  var best=null;
  LESSONS.forEach(function(l){
    (state.progress.quizHistory[l.quizId]||[]).forEach(function(h){
      if(!best||(h.at||0)>best.at)best={num:l.num,pct:h.pct,at:h.at||0};
    });
  });
  if(!best)return "";
  var when=todayKey(new Date(best.at))===todayKey()?"today"
    :todayKey(new Date(best.at))===todayKey(new Date(Date.now()-86400000))?"yesterday"
    :new Date(best.at).toLocaleDateString("en-IN",{day:"numeric",month:"short"});
  return "Last quiz "+when+": Lesson "+best.num+", "+best.pct+"%.";
}

/* ---------- guest home (logged-out overview, 1798420000) ----------
   Approved demo ditto: hero, 5-phone teardown fan (opens from the
   centre on every entry, hover lifts + caption, cursor away resets
   to Spotify, mobile swipe/tap), feature strip, closing band.
   Logged-in users never see this; they get the dashboard below. */
function viewGuestHome(){
  return '<div class="gh">'+
  '<section class="gh-hero">'+
    '<h1>Learn Flutter <br class="gh-br-m">from zero<br>to your <span class="gh-g">first APK.</span></h1>'+
    '<p class="gh-sub">Small lessons teach you, quizzes check you, and real apps open up part by part — with your progress saved along the way. <b>Everything is free.</b></p>'+
    '<div class="gh-cta"><button class="gh-btn" id="gh-explore" type="button">Explore <span aria-hidden="true">↓</span></button></div>'+
    '<p class="gh-note">No account needed to start · English or Hinglish</p>'+
  '</section>'+
  '<section class="gh-screens" id="gh-screens">'+
    '<div class="gh-sec-head"><h2>Learn from the apps you already use</h2>'+
    '<p>WhatsApp, Instagram, Spotify — every screen opens part by part, and each part shows the widget and code behind it. Tap a screen.</p></div>'+
    '<div class="gh-stage gh-fan-closed" id="gh-stage"><div class="gh-phones" id="gh-phones"></div></div>'+
    '<div class="gh-dots" id="gh-dots" aria-hidden="true"></div>'+
    '<div class="gh-caption"><div class="gh-fade" id="gh-caption"></div></div>'+
    '<p class="gh-legal">App names belong to their owners. These screens are rebuilt in Flutter for learning — FlutterForward is not affiliated with or endorsed by them.</p>'+
  '</section>'+
  '<section class="gh-features">'+
    '<div class="gh-sec-head"><h2>Everything you need, nothing you don\'t</h2>'+
    '<p>One platform, start to finish — no scattered videos, no locked lessons.</p></div>'+
    '<div class="gh-feat-grid">'+
      '<a class="gh-feat-col" href="#/lessons"><div class="gh-big">40</div><h3>Small lessons</h3><p>Dart basics to a shareable APK, in small parts you finish in one sitting. English or Hinglish, your choice.</p></a>'+
      '<a class="gh-feat-col" href="#/quizzes"><div class="gh-big">800</div><h3>Quiz questions</h3><p>Every lesson ends with a quiz that explains each answer, so you know what stuck and what to revise.</p></a>'+
      '<a class="gh-feat-col" href="#/teardowns"><div class="gh-big">13</div><h3>App teardowns</h3><p>WhatsApp, Instagram, Spotify and more — opened part by part, with the widget and code behind every piece.</p></a>'+
      '<a class="gh-feat-col" href="#/resources"><div class="gh-big">₹49</div><h3>Zero to APK book</h3><p>The 21-day book with 5 real apps, for when you want the whole path in one place. Preview is free.</p></a>'+
    '</div>'+
  '</section>'+
  '<section class="gh-closing"><div class="gh-closing-in">'+
    '<h2>Your first app is 40 small lessons away.</h2>'+
    '<p>Start free, no account needed. Log in whenever you want your progress saved.</p>'+
    '<a class="gh-btn" href="#/lesson/1">Start Lesson 1</a>'+
  '</div></section></div>';
}
var _ghObserver=null,_ghResize=null,_ghDocPointer=null;
function bindGuestHome(){
  if(_ghObserver){_ghObserver.disconnect();_ghObserver=null}
  if(_ghResize){window.removeEventListener("resize",_ghResize);_ghResize=null}
  if(_ghDocPointer){document.removeEventListener("pointerdown",_ghDocPointer);_ghDocPointer=null}
  var stage=document.getElementById("gh-stage");
  if(!stage)return;
  var reduced=reducedMotion();
const icons = {
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/></svg>',
  play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
  user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 5-5.5 8-5.5s6.5 1.5 8 5.5"/></svg>',
  mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  video:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/></svg>',
  send:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 11.5 21 3l-6.5 18-2.7-7.3z"/></svg>'
};
const bnav = on => `<span class="gh-bnav"><span class="${on===0?'gh-on':''}">${icons.home}</span><span class="${on===1?'gh-on':''}">${icons.search}</span><span class="${on===2?'gh-on':''}">${icons.plus}</span><span class="${on===3?'gh-on':''}">${icons.play}</span><span class="${on===4?'gh-on':''}">${icons.user}</span></span>`;

const apps = [
  { cls:'wa', name:'WhatsApp chat', cap:'16 parts to explore — bubbles and composer.',
    html:`<span class="gh-top"><span class="gh-dot" style="width:27px;height:27px;background:#7d94a6;font-size:11px">A</span><span><b>Aarav</b><small>online</small></span></span>
    <span class="gh-body"><span class="gh-day">Today</span>
      <span class="gh-bub">Finished the layout lesson?</span>
      <span class="gh-bub gh-me">Yes! Row and Column make sense <span class="gh-tick">✓✓</span></span>
      <span class="gh-bub">Send your APK when ready</span>
      <span class="gh-bub gh-me">Building it now <span class="gh-tick">✓✓</span></span>
      <span class="gh-bub gh-me">Done, sending it <span class="gh-tick">✓✓</span></span>
    </span>
    <span class="gh-comp"><span class="gh-field">Message</span><span class="gh-send">${icons.send}</span></span>` },
  { cls:'ig', name:'Instagram profile', cap:'15 parts to explore — avatar, stats, photo grid.',
    html:`<span class="gh-top">flutterforward ${icons.plus}</span>
    <span class="gh-prof"><span class="gh-ava"><i>F</i></span><span class="gh-nums"><span><b>40</b>lessons</span><span><b>13</b>apps</span><span><b>800</b>quiz</span></span></span>
    <span class="gh-bio"><b>FlutterForward</b><br>Learn Flutter from zero.<br>One small lesson at a time.</span>
    <span class="gh-actions"><span>Follow</span><span>Message</span></span>
    <span class="gh-grid"><i style="background:radial-gradient(circle at 72% 26%,#f4e3b2 0 11%,transparent 12%),linear-gradient(160deg,#aebfcc 55%,#7d94a6)"></i><i style="background:radial-gradient(circle at 30% 30%,#fff3e0 0 10%,transparent 11%),linear-gradient(150deg,#d3bda9 55%,#b08d6d)"></i><i style="background:radial-gradient(circle at 68% 24%,#eef6e6 0 10%,transparent 11%),linear-gradient(160deg,#a9bfa9 55%,#6f8f6a)"></i><i style="background:radial-gradient(circle at 34% 28%,#f2e8f7 0 11%,transparent 12%),linear-gradient(150deg,#c3b3cf 55%,#8d7ba6)"></i><i style="background:radial-gradient(circle at 70% 30%,#e8f2f8 0 10%,transparent 11%),linear-gradient(160deg,#a9bccb 55%,#5f7d8c)"></i><i style="background:radial-gradient(circle at 32% 26%,#fff8e1 0 11%,transparent 12%),linear-gradient(150deg,#d6c69e 55%,#a98f5a)"></i></span>
    ${bnav(4)}` },
  { cls:'sp', name:'Spotify playlist', cap:'46 parts to explore — cover, track rows, fast list.',
    html:`<span class="gh-top">Good evening</span>
    <span class="gh-cover"><b>Coding Focus</b><small>42 songs · made for you</small></span>
    <span class="gh-song"><span class="gh-thumb" style="background:#2e5e4e"></span><span class="gh-n"><b>Midnight Drive</b><small>Aarohi</small></span><span class="gh-heart">♥</span></span>
    <span class="gh-song"><span class="gh-thumb" style="background:#5b4a68"></span><span class="gh-n"><b>Monsoon Window</b><small>Kabir</small></span></span>
    <span class="gh-song"><span class="gh-thumb" style="background:#7a5a3a"></span><span class="gh-n"><b>Paper Planes</b><small>Meera</small></span></span>
    <span class="gh-player"><span class="gh-playb">${icons.play}</span><span><b>Midnight Drive</b><small>Aarohi</small></span></span>` },
  { cls:'gm', name:'Gmail inbox', cap:'45 parts to explore — search, mail list, compose.',
    html:`<span class="gh-top"><span style="color:#59636e;font-size:15px">☰</span><span class="gh-search">Search in mail</span></span>
    <span class="gh-lbl">PRIMARY</span>
    <span class="gh-mail"><span class="gh-dot" style="width:29px;height:29px;background:#c26a63;font-size:12px">F</span><span class="gh-t"><span class="gh-from">FlutterForward<small>9:41</small></span><span class="gh-subj">Quiz result ready</span><span class="gh-prev">Scored 18 of 20.</span></span></span>
    <span class="gh-mail"><span class="gh-dot" style="width:29px;height:29px;background:#5b7fa6;font-size:12px">G</span><span class="gh-t"><span class="gh-from">GitHub<small>8:15</small></span><span class="gh-subj">Commit pushed</span><span class="gh-prev">Lesson 12 is live.</span></span></span>
    <span class="gh-mail"><span class="gh-dot" style="width:29px;height:29px;background:#5f8f6a;font-size:12px">R</span><span class="gh-t"><span class="gh-from">RTU Kota<small>Tue</small></span><span class="gh-subj">Semester timetable</span><span class="gh-prev">Timetable is out.</span></span></span>
    <span class="gh-fab">✎ Compose</span>
    <span class="gh-bnav"><span class="gh-on">${icons.mail}</span><span>${icons.video}</span></span>` },
  { cls:'yt', name:'YouTube player', cap:'69 parts to explore — video, title, progress.',
    html:`<span class="gh-top"><span class="gh-play"></span>YouTube ${icons.search}</span>
    <span class="gh-thumb"><b>Build your first Flutter app</b><small>12:48</small></span>
    <span class="gh-meta"><span class="gh-dot" style="width:30px;height:30px;background:#1a7f37;font-size:11px">F</span><span><b>Build your first Flutter app</b><small>FlutterForward · 12K</small></span></span>
    <span class="gh-thumb gh-thumb2"><b>Row vs Column, explained</b><small>8:05</small></span>
    <span class="gh-meta"><span class="gh-dot" style="width:30px;height:30px;background:#1a7f37;font-size:11px">F</span><span><b>Row vs Column, explained</b><small>FlutterForward · 9K</small></span></span>
    ${bnav(0)}` }
];
  var DEFAULT=2;
  var fan=[[-3.5,26],[-1.75,8],[0,0],[1.75,8],[3.5,26]];
  var phonesEl=document.getElementById("gh-phones");
  var dotsEl=document.getElementById("gh-dots");
  var caption=document.getElementById("gh-caption");
  function isMobile(){return window.innerWidth<=900}
  apps.forEach(function(a,i){
    var b=document.createElement("button");
    b.className="gh-mp gh-"+a.cls;
    b.type="button";
    b.setAttribute("aria-label",a.name+" teardown");
    b.style.setProperty("--r",fan[i][0]+"deg");
    b.style.setProperty("--y",fan[i][1]+"px");
    b.style.setProperty("--from",DEFAULT-i);
    b.style.setProperty("--dist",Math.abs(i-DEFAULT));
    b.style.setProperty("--z",5-Math.abs(i-DEFAULT));
    b.innerHTML='<span class="gh-scr">'+a.html+"</span>";
    b.addEventListener("mouseenter",function(){if(!isMobile())lift(i)});
    b.addEventListener("focus",function(){if(!isMobile())lift(i)});
    b.addEventListener("click",function(){
      select(i,true);
      if(isMobile()){
        userPicked=true;
        setLift(i);
        centrePhone(i,true);
      }
    });
    phonesEl.appendChild(b);
    dotsEl.appendChild(document.createElement("i"));
  });
  var phones=Array.prototype.slice.call(phonesEl.children);
  var dots=Array.prototype.slice.call(dotsEl.children);
  var cur=-1,lifted=-1,capTimer=null;
  var centering=false,centreTimer=null,userPicked=false;
  /* Phone: exact centre from layout offsets (offsetLeft is relative to
     the page, so subtract the scroller's own offset). End padding in
     CSS lets even the first/last phone reach the centre. */
  function centrePhone(i,smooth){
    if(!isMobile())return;
    var p=phones[i];if(!p)return;
    var target=(p.offsetLeft-phonesEl.offsetLeft)
      -(phonesEl.clientWidth-p.offsetWidth)/2;
    target=Math.max(0,Math.min(target,
      phonesEl.scrollWidth-phonesEl.clientWidth));
    centering=true;clearTimeout(centreTimer);
    if(smooth&&!reduced&&phonesEl.scrollTo)
      phonesEl.scrollTo({left:target,behavior:"smooth"});
    else phonesEl.scrollLeft=target;
    centreTimer=setTimeout(function(){centering=false},
      smooth&&!reduced?750:80);
  }
  function resetMobileDefault(smooth){
    if(!isMobile())return;
    userPicked=false;
    select(DEFAULT,true);setLift(DEFAULT);centrePhone(DEFAULT,smooth);
  }
  function paintCaption(i){
    caption.innerHTML="<b>"+apps[i].name+"</b><span>"+apps[i].cap+"</span>";
    caption.classList.remove("gh-out");
  }
  function select(i,animate){
    if(i===cur)return;
    cur=i;
    phones.forEach(function(p,j){
      p.classList.toggle("gh-sel",j===i);
      p.setAttribute("aria-pressed",j===i?"true":"false");
    });
    dots.forEach(function(d,j){d.classList.toggle("gh-on",j===i)});
    clearTimeout(capTimer);
    if(animate&&!reduced){
      caption.classList.add("gh-out");
      capTimer=setTimeout(function(){paintCaption(i)},200);
    }else paintCaption(i);
  }
  function setLift(i){
    lifted=i;
    phones.forEach(function(p,j){
      p.classList.toggle("gh-lift",j===i);
      var d=j-i;
      p.style.setProperty("--push",(i<0||d===0?0:Math.sign(d)*Math.max(0,13-Math.abs(d)*5))+"px");
    });
    stage.classList.toggle("gh-hovering",i>=0&&!isMobile());
  }
  function lift(i){select(i,true);setLift(i)}
  function resetFan(){setLift(-1);select(DEFAULT,true)}
  stage.addEventListener("mouseleave",function(){if(!isMobile())resetFan()});
  stage.addEventListener("focusout",function(e){
    if(!isMobile()&&!stage.contains(e.relatedTarget))resetFan();
  });
  /* mobile: caption + dots follow the centred phone while swiping */
  var scrollTick=false;
  phonesEl.addEventListener("scroll",function(){
    if(!isMobile()||scrollTick||centering)return;
    scrollTick=true;
    requestAnimationFrame(function(){
      scrollTick=false;
      if(centering)return;
      var mid=phonesEl.scrollLeft+phonesEl.clientWidth/2;
      var best=0,bestDist=1e9;
      phones.forEach(function(p,j){
        var c=(p.offsetLeft-phonesEl.offsetLeft)+p.offsetWidth/2;
        var dist=Math.abs(c-mid);
        if(dist<bestDist){bestDist=dist;best=j}
      });
      if(best!==cur){userPicked=true;select(best,true);setLift(best)}
    });
  },{passive:true});
  phonesEl.addEventListener("scrollend",function(){
    if(centering){clearTimeout(centreTimer);centering=false}
  },{passive:true});
  select(DEFAULT,false);
  /* fan opening animation (replays on every entry) */
  var fanOpen=false,fanTimer=null;
  function openFan(){
    if(fanOpen)return;
    fanOpen=true;
    /* Every entry starts from the default screen, centred on phone:
       fan opens around it, never off to one side. */
    if(isMobile())resetMobileDefault(false);
    if(reduced){
      stage.classList.remove("gh-fan-closed");
      stage.classList.add("gh-fan-open");
      return;
    }
    stage.classList.add("gh-fan-opening");
    requestAnimationFrame(function(){requestAnimationFrame(function(){
      stage.classList.remove("gh-fan-closed");
      stage.classList.add("gh-fan-open");
    })});
    clearTimeout(fanTimer);
    fanTimer=setTimeout(function(){stage.classList.remove("gh-fan-opening")},1250);
  }
  function closeFan(instant){
    fanOpen=false;
    clearTimeout(fanTimer);
    stage.classList.remove("gh-fan-open","gh-fan-opening");
    if(instant)stage.classList.add("gh-fan-instant");
    stage.classList.add("gh-fan-closed");
    if(instant){
      void stage.offsetWidth;
      stage.classList.remove("gh-fan-instant");
    }
    if(!isMobile())resetFan();
  }
  if(window.IntersectionObserver){
    _ghObserver=new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.intersectionRatio>=0.55)openFan();
        else if(e.intersectionRatio<0.48&&fanOpen)closeFan(false);
      });
    },{threshold:[0,0.48,0.55]});
    _ghObserver.observe(stage);
  }else openFan();
  /* Phone: tapping anywhere outside the fan brings the default
     screen back to the centre. */
  _ghDocPointer=function(e){
    if(!isMobile()||!fanOpen||cur===DEFAULT)return;
    if(stage.contains(e.target))return;
    resetMobileDefault(true);
  };
  document.addEventListener("pointerdown",_ghDocPointer,{passive:true});
  document.getElementById("gh-explore").addEventListener("click",function(){
    var target=document.getElementById("gh-screens");
    var alreadyThere=Math.abs(target.getBoundingClientRect().top-62)<90;
    closeFan(true);
    if(isMobile())resetMobileDefault(false);
    target.scrollIntoView({behavior:reduced?"auto":"smooth"});
    /* the stage may already be partly visible, so the observer may not
       fire again after closeFan() — check once the scroll settles */
    function tryOpen(){
      var r=stage.getBoundingClientRect();
      var vis=Math.max(0,Math.min(r.bottom,window.innerHeight)-Math.max(r.top,0));
      if(r.height&&vis/r.height>=0.55)openFan();
    }
    if(alreadyThere)setTimeout(openFan,reduced?0:420);
    else{setTimeout(tryOpen,650);setTimeout(tryOpen,1100)}
  });
  /* Centre the default now, and again once layout/fonts settle, so a
     late layout shift on a real phone cannot leave it off-centre.
     Never yank the row after the user has picked a screen. */
  resetMobileDefault(false);
  requestAnimationFrame(function(){
    if(!userPicked)centrePhone(DEFAULT,false)});
  if(document.fonts&&document.fonts.ready)
    document.fonts.ready.then(function(){
      if(!userPicked&&cur===DEFAULT)centrePhone(DEFAULT,false)});
  setTimeout(function(){
    if(!userPicked&&cur===DEFAULT)centrePhone(DEFAULT,false)},400);
  var lastW=window.innerWidth;
  _ghResize=function(){
    var w=window.innerWidth;
    if(w===lastW)return; /* URL-bar height changes only */
    lastW=w;
    if(isMobile())centrePhone(cur<0?DEFAULT:cur,false);
    else resetFan();
  };
  window.addEventListener("resize",_ghResize);
}

function viewHome(){
  if(!accountView())return viewGuestHome();
  var cur=currentLesson();
  var _lastNum=lastOpenedLesson(),_lastLesson=_lastNum?lessonByNum(_lastNum):null;
  if(_lastLesson&&!isDone(_lastLesson))cur=_lastLesson;var done=lessonsDoneCount(),pct=Math.round(done/LESSONS.length*100);
  var ri=rankIndex(),name=headerAuthName(),logged=accountView();
  /* Known account, no cached progress yet (first load after this
     update): greeting + skeleton in the dashboard's own shape, never
     a wrong guest Day-1 dashboard that swaps seconds later. */
  if(name&&!state.user&&!_progressFromCache&&!state.authUnavailable){
    _dashSkeletonShown=true;
    var skHour=new Date().getHours();
    var skGreet=skHour<12?"Good morning":skHour<17?"Good afternoon":"Good evening";
    return '<div class="dash-greet"><div class="dash-greet-text"><h1>'+
     skGreet+", "+esc(name.split(" ")[0])+'</h1><p>Loading your progress…</p></div>'+
     '</div>'+
     '<div class="dash-skeleton" aria-busy="true" aria-label="Loading your dashboard">'+
     '<div class="dash-skel dash-skel-green"></div>'+
     '<div class="dash-r1-grid"><div class="dash-skel"></div>'+
     '<div class="dash-skel"></div><div class="dash-skel"></div></div></div>';
  }
  var hour=new Date().getHours();
  var greet=hour<12?"Good morning":hour<17?"Good afternoon":"Good evening";
  var scores=topicScores();
  var avg=scores.length?Math.round(scores.reduce(function(s,t){return s+t.best},0)/scores.length):null;
  var strong=scores.filter(function(t){return t.best>=90})
    .sort(function(a,b){return b.best-a.best||a.num-b.num}).slice(0,2);
  var weak=scores.filter(function(t){return t.best<PASS_PERCENT})
    .sort(function(a,b){return a.best-b.best||a.num-b.num}).slice(0,2);

  var head,sub="";
  if(logged||name){
    head=greet+(name?", "+esc(name.split(" ")[0]):"");
    /* Phase/lessons-done sub-line removed 2026-12-29 (user screenshot). */
  }else{
    head=greet;sub="";
  }
  var stats="";
  if(logged){
    stats='<div class="dash-stats" aria-label="Your progress">'+
     '<div class="dash-stat"><b data-dash-count="'+pct+'" data-dash-suffix="%">'+pct+'%</b><span>Course complete</span></div>'+
     '<div class="dash-stat"><b data-dash-count="'+done+'" data-dash-den="/40">'+done+'<small>/40</small></b><span>Lessons done</span></div>'+
     '<div class="dash-stat"><b data-dash-count="'+quizzesPassedCount()+'" data-dash-den="/40">'+quizzesPassedCount()+'<small>/40</small></b><span>Quizzes passed</span></div>'+
     '<div class="dash-stat"><b'+(avg==null?"":' data-dash-count="'+avg+'" data-dash-suffix="%"')+'>'+(avg==null?"—":avg+"%")+'</b><span>Average score</span></div></div>';
  }
  var greetHtml='<div class="dash-greet"><div class="dash-greet-text"><h1>'+head+'</h1>'+
    (sub?'<p>'+sub+'</p>':"")+'</div>'+
    stats+'</div>';

  /* green card: major info only — current lesson, where you stopped, continue */
  var green;
  function ringHtml(now,den,label){
    /* GitHub-feel B: progress bar strip instead of the ring;
       data-dash-bar keeps the home-open animation, count keeps
       the number animation. */
    var pctR=den?Math.round(now/den*100):0;
    return '<div class="dash-cont-progress" role="img" aria-label="'+
     now+(den?" of "+den:"")+" "+label+'">'+
     '<div class="dash-cont-progress-lab"><span>Lesson progress</span>'+
     '<span class="dash-cont-progress-num"><b data-dash-count="'+now+'">'+now+'</b> '+label+'</span></div>'+
     '<div class="dash-cont-progress-track"><i data-dash-bar="'+pctR+
     '" style="width:'+pctR+'%"></i></div></div>';
  }
  if(cur){
    var page=savedLessonPage(cur.num),total=savedLessonPageTotal(cur.num);
    var where=page>0?("You stopped at page "+(page+1)+(total?" of "+total:"")+".")
      :(lessonMins(cur.num)+" min · "+lessonParts(cur.num)+" parts, then a 10-question quiz.");
    green='<section class="dash-continue" aria-label="Continue learning">'+
     '<div class="dash-continue-main">'+
     '<span class="dash-tag">Lesson '+cur.num+' of 40 · Phase '+(PHASES.indexOf(phaseOf(cur.num))+1)+'</span>'+
     '<h2>'+esc(cur.title)+'</h2><p>'+where+'</p>'+
     '<a class="dash-btn" href="#/lesson/'+cur.num+'">'+
     (page===0&&done===0&&cur.num===1?"Start Lesson "+cur.num:"Continue Lesson "+cur.num)+'</a></div>'+
     ringHtml(page>0?page+1:0,total||0,"pages read")+'</section>';
  }else{
    green='<section class="dash-continue" aria-label="Course complete">'+
     '<div class="dash-continue-main"><span class="dash-tag">Course complete</span>'+
     '<h2>All 40 lessons done</h2><p>Review any lesson, or retake a quiz to keep it fresh.</p>'+
     '<a class="dash-btn" href="#/lessons">Review lessons</a></div>'+
     ringHtml(40,40,"lessons done")+'</section>';
  }

  /* weak / strong topics from best quiz scores */
  function topicRow(t,isWeak){
    return '<div class="dash-topic"><div class="dash-topic-name"><b>'+esc(t.title)+'</b>'+
     '<span>Lesson '+t.num+' quiz</span></div>'+
     (isWeak?'<a class="dash-revise" href="#/lesson/'+t.num+'">Revise</a>':"")+'</div>';
  }
  var topics;
  if(!logged){topics=""}else if(!scores.length){
    topics='<section class="dash-card dash-topics" aria-label="Your topics"><h3>Your topics</h3>'+
     '<div class="dash-empty">No quiz results yet. Your first quiz decides your first '+
     'strong or weak topic.</div></section>';
  }else{
    topics='<section class="dash-card dash-topics" aria-label="Your topics"><h3>Your topics</h3>'+
     '<p class="dash-note">From your lesson quiz results.</p>'+
     '<div class="dash-sect"><span class="dash-dot"></span><h4>Strong</h4></div>'+
     (strong.length?strong.map(function(t){return topicRow(t,false)}).join("")
       :'<p class="dash-none">No strong topic yet — keep going.</p>')+
     '<div class="dash-sect"><span class="dash-dot amber"></span><h4>Needs revision</h4></div>'+
     (weak.length?weak.map(function(t){return topicRow(t,true)}).join("")
       :'<p class="dash-none">Nothing needs revision. Clean sheet.</p>')+'</section>';
  }

  /* course progress by phase + what comes next */
  var phaseHtml=PHASES.map(function(p,i){
    var rows=LESSONS.filter(function(l){return l.num>=p.from&&l.num<=p.to});
    var pd=rows.filter(isDone).length;
    var short=["Dart fundamentals","Core UI","State management","Data & networking",
     "Backend & cloud","Advanced & production","Launch & career"][i];
    var now=cur&&cur.num>=p.from&&cur.num<=p.to;
    var pctP=Math.round(pd/rows.length*100),complete=pd===rows.length;
    return '<div class="dash-phase-row'+(now?" now":"")+(complete?" complete":"")+'">'+
     '<span class="dash-phase-num" aria-hidden="true">'+(complete?"✓":(i+1))+'</span>'+
     '<span class="dash-phase-main"><span class="dash-phase-top"><b>'+short+'</b>'+
     '<small>'+(logged?pd+" of "+rows.length+" done":rows.length+" lessons")+'</small></span>'+
     '<span class="dash-phase-track" role="progressbar" aria-valuenow="'+pctP+
     '" aria-valuemin="0" aria-valuemax="100" aria-label="'+short+' progress">'+
     '<i data-dash-bar="'+pctP+'" style="width:'+pctP+'%"></i></span></span>'+
     (now?'<span class="dash-phase-now">Now</span>':"")+'</div>';
  }).join("");
  var course='<section class="dash-card dash-course" aria-label="Course progress"><h3>'+
    (logged?"Course progress":"The whole course, in 7 phases")+'</h3>'+
    '<div class="dash-phase-list">'+phaseHtml+'</div></section>';

  /* Today's Plan */
  var plan=ensureTodayPlan();
  var doneCount=0;
  var planRows=plan.tasks.map(function(task){
    var l=lessonByNum(task.num),st=planTaskState(task);
    if(st.done)doneCount++;
    var title,sub2,href,action;
    if(task.type==="lesson"){
      title=(logged?"Finish Lesson ":"Lesson ")+task.num+" — "+esc(l.title);
      var pg=savedLessonPage(task.num);
      sub2=st.detail||(pg>0?("From page "+(pg+1)+" · "+lessonMins(task.num)+" min lesson")
        :(lessonMins(task.num)+" min · "+lessonParts(task.num)+" parts"));
      href="#/lesson/"+task.num;action="";
    }else if(task.type==="quiz"){
      title="Quiz "+task.num+" — "+esc(l.title);
      sub2=st.detail||"10 questions";
      href="#/quiz/"+task.num;action="Start";
    }else if(task.type==="revise"){
      title="Revise "+esc(l.title);
      sub2=st.detail||("Lowest score "+quizBest(task.num)+"% · retake Quiz "+task.num);
      href="#/lesson/"+task.num;action="Revise";
    }else{
      title="Daily quiz";
      sub2=st.detail||("5 questions from Lesson "+task.num+" · fresh today");
      href="#/quiz/daily";action="Start";
    }
    return '<a class="dash-task'+(st.done?" done":"")+'" href="'+href+'" aria-label="'+
     title.replace(/<[^>]+>/g,"")+'. '+sub2+(st.done?". Done":"")+'">'+
     '<span class="dash-check'+(st.done?" done":"")+'" aria-hidden="true">'+(st.done?"✓":"")+'</span>'+
     '<span class="dash-task-text"><b>'+title+'</b><span>'+sub2+'</span></span>'+
     (st.done||!action?"":'<span class="dash-go'+(task.type==="revise"?" dash-go-quiet":"")+'">'+action+'</span>')+'</a>';
  }).join("");
  var allDone=doneCount===plan.tasks.length;
  var planHtml='<section class="dash-card dash-plan" aria-label="Today\'s plan">'+
   '<div class="dash-card-head"><h3>'+(logged?"Today\'s plan":"Your Day 1 plan")+'</h3>'+
   '<span class="dash-plan-count" data-dash-count="'+doneCount+'" data-dash-suffix=" of '+plan.tasks.length+' done">'+doneCount+' of '+plan.tasks.length+' done</span>'+
   '<span class="dash-plan-actions"><a class="see-all dash-all-quizzes" href="#/quizzes">All quizzes</a></span></div>'+
   planRows+
   '<p class="dash-note dash-plan-note">'+(allDone
     ?"All done for today. A fresh plan arrives tomorrow."
     :"Ticks itself from your real progress. A fresh plan arrives tomorrow.")+'</p></section>';

  return greetHtml+green+
    '<div class="dash-r1-grid'+(logged?"":" dash-r1-grid-2")+'">'+topics+planHtml+course+'</div>'+
   (logged?"":'<p class="note c-note">All lessons are unlocked. '+
     '<a href="#/profile" style="text-decoration:underline;text-underline-offset:3px">Log in</a>'+
     ' to save your progress and get a plan that follows you.</p>');
}


/* ---------- lessons list ---------- */
function lessonRow(l,curNum,phaseIdx){
  var done=isDone(l),locked=isLocked(l.num),cur=l.num===curNum;
  var status=done?"Done":cur?"Current":l.num===curNum+1?"Up next":locked?"Locked":"Later";
  var pill=status==="Later"?"":'<span class="pill'+(cur?" pill-cur":done?" pill-done":locked?" pill-locked":"")+'">'+
    (locked?LOCK_SVG:"")+statusLabel(status)+(done?" ✓":"")+"</span>";
  return '<a class="mini-card'+(cur?" current-card":locked?" locked-card":"")+
   '" href="#/lesson/'+l.num+'" aria-label="Lesson '+l.num+": "+esc(lessonTitle(l))+(status==="Later"?"":". "+status)+'">'+
   '<span class="mini-top">'+pill+'<span class="mini-num">'+
   (l.num<10?"0":"")+l.num+"</span></span>"+
   "<h3>"+esc(lessonTitle(l))+"</h3><p>"+esc(lessonDesc(l))+"</p>"+
   '<span class="mini-foot"><span>'+lessonTimeLabel(l.num)+
   ' \u00b7 '+T("Quiz after","Baad me quiz")+'</span><span class="mini-arrow" aria-hidden="true">→</span></span></a>';
}
function viewLessons(){
  var cur=currentLesson(),curNum=cur?cur.num:-1,done=lessonsDoneCount();
  var pct=Math.round(done/LESSONS.length*100);
  var phases=PHASES.map(function(p,i){
    var rows=LESSONS.filter(function(l){return l.num>=p.from&&l.num<=p.to});
    var pd=rows.filter(isDone).length;
    return '<section class="phase"><div class="phase-head">'+
     '<span class="phase-dot" aria-hidden="true">'+(i+1)+'</span><h2>'+esc(phaseName(p))+"</h2>"+
     '<span class="phase-meta">Lessons '+p.from+T(" to "," se ")+p.to+" · "+pd+T(" of "," / ")+rows.length+T(" done"," ho gaye")+"</span></div>"+
     '<div class="card-grid">'+rows.map(function(l){return lessonRow(l,curNum,i)}).join("")+"</div></section>";
  }).join("");
  return '<div class="p-wrap"><div class="p-headrow"><h1>'+T("Lessons","Saare lessons")+'</h1>'+
   '<span class="pill">40 lessons · 7 '+T("phases","hisse")+'</span>'+
   '<div class="p-head-actions p-head-actions-wide">'+
   '<span class="progress-pill"><span><b>'+done+"</b> / "+LESSONS.length+T(" done"," ho gaye")+'</span>'+
   '<span class="progress-track" role="progressbar" aria-valuenow="'+pct+
   '" aria-valuemin="0" aria-valuemax="100" aria-label="Course progress">'+
   '<span class="progress-fill" style="width:'+pct+'%"></span></span></span>'+
   "</div></div>"+phases+"</div>";
}

/* ---------- lesson detail — flippable book pages ---------- */
/* Same behaviour as the live site: cover page first, then content paginated
   page-by-page measured to fit the sheet (blocks move whole, lists split per
   item, a page never ends on a heading, last page measured with its end
   matter), prev/next flip controls, dots + page indicator, tap zones,
   arrow keys and touch swipe. Design stays in the C language. */
var _book={num:0,lang:"en",pages:[],page:0,scale:1,blocks:[],meta:null,flip:false,raf:0};
var _bookMeasurer=null,_bookResizeTimer=null;

/* English promise line for lessons whose html_en promise was saved
   in Hinglish (4, 13-18); Hinglish mode uses LESSON_HI[][2]. */
var LESSON_PROMISE_EN={
 4:"After this lesson, you will be able to look at any screen and say which widgets it is made of.",
 13:"After this lesson, your app will not just show — it will also change on tap.",
 14:"When one value is needed across the whole app, setState alone is not enough.",
 15:"The most direct way to handle shared state — the Flutter team's recommended starting point.",
 16:"Provider's modern successor — safer, more testable, free of context.",
 17:"The strictest, most testable way to keep business logic separate from the UI.",
 18:"Three tools, one package — and an honest look at its cost."};
function lessonContentHtml(num,l){
  var d=lessonData(num);
  if(d){if(state.lang!=="hi"){
      var _en=LESSON_PROMISE_EN[num];
      return _en?d.html_en.replace(/<p class="promise">[\s\S]*?<\/p>/,
        '<p class="promise">'+esc(_en)+"</p>"):d.html_en}
    var _h=d.html_hi.replace(/<p class="promise">[\s\S]*?<\/p>/,
      '<p class="promise">'+esc(LESSON_HI[num-1]?LESSON_HI[num-1][2]:"")+"</p>");
    return _h.replace(/Common mistake:/g,"Aam galti:")}
  return '<p class="promise">'+esc(lessonDesc(l))+"</p>";
}
function bookParseBlocks(body){
  var tmp=document.createElement("div");tmp.innerHTML=body;
  var blocks=[],part=1,h2c=0;
  Array.prototype.forEach.call(tmp.childNodes,function(el){
    if(el.nodeType===3){
      if(el.textContent.trim())blocks.push({kind:"other",part:part,html:"<p>"+esc(el.textContent.trim())+"</p>"});
      return;
    }
    if(el.nodeType!==1)return;
    var tag=el.tagName.toLowerCase();
    var cls=(el.getAttribute("class")||"").split(/\s+/)[0]||"";
    if(tag==="h2"){h2c++;var m=el.textContent.match(/Part\s+(\d+)/);part=m?parseInt(m[1],10):h2c;
      blocks.push({kind:"h2",part:part,html:el.outerHTML});}
    else if(tag==="ul"){
      var items=[];
      Array.prototype.forEach.call(el.children,function(li){
        if(li.tagName.toLowerCase()==="li")items.push(li.outerHTML)});
      blocks.push({kind:"ul",part:part,items:items});
    }
    else if(tag==="div"&&cls==="box")blocks.push({kind:"box",part:part,html:el.outerHTML});
    else if(tag==="div"&&cls==="fig")blocks.push({kind:"fig",part:part,html:el.outerHTML});
    else if(tag==="pre")blocks.push({kind:"pre",part:part,html:el.outerHTML});
    else blocks.push({kind:"other",part:part,html:el.outerHTML});
  });
  return blocks;
}
function bookEnhance(html){
  var t=document.createElement("div");t.innerHTML=html;
  Array.prototype.forEach.call(t.querySelectorAll("pre"),function(pre){
    var raw=pre.textContent;
    pre.innerHTML="<code>"+highlightDart(raw)+"</code>";
  });
  return t.innerHTML;
}
function bookMeasure(html){
  var si=$("#bookSheetInner");
  if(!_bookMeasurer){
    _bookMeasurer=document.createElement("div");
    _bookMeasurer.className="book-sheet-inner lesson-body book-measurer";
    document.body.appendChild(_bookMeasurer);
  }
  _bookMeasurer.innerHTML=html;
  Array.prototype.forEach.call(_bookMeasurer.querySelectorAll("[id]"),function(el){
    el.removeAttribute("id")});
  if(si)_bookMeasurer.style.width=si.clientWidth+"px";
  return _bookMeasurer.offsetHeight;
}
function bookEndMatter(){
  var l=lessonByNum(_book.num);if(!l)return"";
  var prev=lessonByNum(_book.num-1),next=lessonByNum(_book.num+1);
  var pager='<div class="book-pager">'+
    (prev?'<a href="#/lesson/'+prev.num+'"><span class="pn-label">← Previous · Lesson '+
      prev.num+'</span><span class="pn-title">'+esc(lessonTitle(prev))+"</span></a>":"<span></span>")+
    (next?'<a class="pn-next" href="#/lesson/'+next.num+'"><span class="pn-label">Next · Lesson '+
      next.num+' →</span><span class="pn-title">'+esc(lessonTitle(next))+"</span></a>":"<span></span>")+"</div>";
  return lessonActions(l)+pager;
}
function bookCoverTitleParts(title){
  var ci=title.indexOf(":");
  if(ci>=0)return [title.slice(0,ci+1).trim(),title.slice(ci+1).trim()];
  var seps=[" & "," / "," + "],bi=-1,bl=0;
  seps.forEach(function(s){var i=title.lastIndexOf(s);if(i>bi){bi=i;bl=s.length}});
  if(bi>=0)return [title.slice(0,bi+bl).trim(),title.slice(bi+bl).trim()];
  var w=title.split(/\s+/);
  if(w.length<=1)return ["",title];
  return [w.slice(0,-1).join(" "),w[w.length-1]];
}
function bookCoverHTML(){
  var l=lessonByNum(_book.num);if(!l)return"";
  var phase=phaseOf(_book.num),phaseIdx=PHASES.indexOf(phase),cur=currentLesson();
  var ghost=(_book.num<10?"0":"")+_book.num;
  var parts=bookCoverTitleParts(lessonTitle(l));
  var titleHtml=parts[0]&&parts[1]?esc(parts[0])+" <em>"+esc(parts[1])+"</em>"
    :"<em>"+esc(parts[1]||lessonTitle(l))+"</em>";
  var status=isDone(l)?'<span class="pill pill-current">'+statusLabel("Done")+' ✓</span>'
    :(cur&&cur.num===_book.num?'<span class="pill pill-current">'+statusLabel("Current")+'</span>'
    :"");
  var learnItems=_book.blocks.filter(function(b){return b.kind==="h2"})
    .map(function(b){var t=document.createElement("div");t.innerHTML=b.html;
      return t.textContent.replace(/^Part\s+\d+\s*\u2014\s*/,"").trim()});
  var learn='<div class="book-cover-grid book-cover-grid-'+learnItems.length+'" aria-label="'+
   (state.lang==="hi"?"Is lesson me seekhoge":"What you will learn")+'">'+
   learnItems.map(function(t,i){return '<div class="book-cover-card"><b>0'+(i+1)+
     "</b><span>"+esc(t)+"</span></div>"}).join("")+"</div>";
  var foot='<div class="book-cover-foot"><span>~'+lessonMins(_book.num)+' min</span><i></i><span>'+
   _book.pages.length+T(" pages"," page")+"</span><i></i><span>"+lessonParts(_book.num)+
   T(" parts"," hisse")+"</span></div>";
  return '<div class="book-cover book-cover-b">'+
   '<div class="lesson-pills"><span class="pill">'+T("Phase ","Hissa ")+(phaseIdx+1)+
   " · "+esc(phaseName(phase))+"</span>"+status+"</div>"+
   '<div class="book-cover-num">LESSON '+ghost+" / 40</div>"+
   '<h1 class="book-cover-title">'+titleHtml+"</h1>"+
   '<p class="book-cover-desc">'+esc(lessonDesc(l))+"</p>"+learn+foot+"</div>";
}
/* DP-optimal flow: maximise the minimum fill over non-last pages
   (tie-break: fewer pages, then longer pages) — same packing as live. */
function bookBuildFlow(){
  var blocks=_book.blocks,units=[];
  blocks.forEach(function(b,bi){
    if(b.kind==="ul")b.items.forEach(function(li){
      units.push({bi:bi,kind:"li",part:b.part,html:li})});
    else units.push({bi:bi,kind:b.kind,part:b.part,html:bookEnhance(b.html)});
  });
  var si=$("#bookSheetInner");
  var cs=si?getComputedStyle(si):null;
  var padY=cs?parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom):62;
  var avail=si?Math.max(240,si.clientHeight-padY):520;
  var last=units.length-1;
  var endWrap='<div class="book-endmatter">'+bookEndMatter()+"</div>";
  function pageHTML(a,b,inc,showCont){
    var out="",open=false;
    if(showCont)out+='<p class="cont">Part '+units[a].part+" · "+
      (state.lang==="hi"?"jaari":"continued")+"</p>";
    for(var i=a;i<=b;i++){
      var u=units[i];
      if(u.kind==="li"){
        if(!open){out+="<ul>";open=true}
        out+=u.html;
        if(i===b||units[i+1].kind!=="li"||units[i+1].bi!==u.bi){out+="</ul>";open=false}
      }else{
        if(open){out+="</ul>";open=false}
        out+=u.html;
      }
    }
    if(open)out+="</ul>";
    if(inc)out+=endWrap;
    return out;
  }
  var hCache={};
  function H(a,b,inc,showCont){
    var k=a+"-"+b+"-"+(inc?1:0)+"-"+(showCont?1:0);
    if(hCache[k]===undefined)hCache[k]=bookMeasure(pageHTML(a,b,inc,showCont))-padY;
    return hCache[k];
  }
  var n=units.length,dp=new Array(n+1),pagesArr=new Array(n+1),choice=new Array(n+1);
  dp[n]=Infinity;pagesArr[n]=0;choice[n]=-1;
  for(var pos=n-1;pos>=0;pos--){
    var showCont=(pos>0&&units[pos].kind!=="h2");
    var best=-1,bestEnd=-1,bestPages=Infinity;
    for(var end=pos;end<n;end++){
      var inc=(end===last),h=H(pos,end,inc,showCont);
      if(h>avail&&end>pos)break;
      if(units[end].kind==="h2"&&end<last)continue;
      var rest=(end===last)?Infinity:dp[end+1];
      var score=Math.min(h/avail,rest);
      var pg=1+((end===last)?0:pagesArr[end+1]);
      if(score>best+1e-9||(Math.abs(score-best)<=1e-9&&
          (pg<bestPages||(pg===bestPages&&end>bestEnd)))){
        best=score;bestEnd=end;bestPages=pg;
      }
    }
    if(bestEnd<0){bestEnd=pos;best=H(pos,pos,false,showCont)/avail;
      bestPages=1+((pos===last)?0:pagesArr[pos+1])}
    dp[pos]=best;pagesArr[pos]=bestPages;choice[pos]=bestEnd;
  }
  var pages=[],p=0;
  while(p<n){
    var e=choice[p];if(e<0)e=p;
    var inc2=(e===last),sc=(p>0&&units[p].kind!=="h2");
    pages.push({html:pageHTML(p,e,false,sc),h:H(p,e,inc2,sc),anchor:p,end:e,part:units[p].part});
    p=e+1;
  }
  var lp=pages[pages.length-1];
  if(lp&&lp.h>avail){
    lp.h=bookMeasure(lp.html)-padY;
    pages.push({html:"",h:bookMeasure(endWrap)-padY,endOnly:true,anchor:n,end:n,part:units[last].part});
  }
  _book.pages=[{cover:true,html:"",anchor:-1,end:-1,part:0}].concat(pages);
}
function bookFit(){
  var si=$("#bookSheetInner");if(!si)return;
  si.style.transform="";si.style.height="";
  var nat=si.scrollHeight,availH=si.clientHeight;
  var s=Math.min(1,availH/Math.max(1,nat));
  if(s<0.78)s=0.78;
  _book.scale=s;
  /* Height must grow to natural before scaling, else overflow:hidden
     clips the foot/learn box in layout space and scale cannot undo it. */
  if(s<1){si.style.height=nat+"px";si.style.transform="scale("+s+")";si.style.transformOrigin="top center"}
}
function bookSyncNav(){
  var total=_book.pages.length,cur=_book.page;
  var lb=$("#bookPageLabel");
  if(lb){lb.textContent=isHi()?("Page "+(cur+1)+", kul "+total):("Page "+(cur+1)+" of "+total);
    if(_book.labelPage!==cur){_book.labelPage=cur;
      lb.classList.remove("label-pop");void lb.offsetHeight;
      lb.classList.add("label-pop")}}
  var prev=$("#book-prev"),next=$("#book-next");
  if(prev)prev.disabled=cur===0;
  if(next){
    if(cur===total-1){next.disabled=false;next.dataset.endAction="quiz";
      next.innerHTML=T('<span class="bn-long">Take quiz</span><span class="bn-short">Quiz</span> \u2192','<span class="bn-long">Quiz do</span><span class="bn-short">Quiz</span> \u2192')}
    else{next.disabled=false;delete next.dataset.endAction;
      next.innerHTML=T('<span class="bn-long">Next page</span><span class="bn-short">Next</span> \u2192','<span class="bn-long">Agla page</span><span class="bn-short">Agla</span> \u2192')}
  }
  var sw=$("#bookSheetWrap");
  if(sw){sw.classList.toggle("book-at-start",cur===0);
    sw.classList.toggle("book-at-end",cur===total-1)}
}
function bookRenderPage(){
  var si=$("#bookSheetInner");if(!si||!_book.pages.length)return;
  var pg=_book.pages[_book.page];
  si.innerHTML=pg.cover?bookCoverHTML():pg.html;
  if(pg.cover&&!_book.coverShown){_book.coverShown=true;
    var cov=si.querySelector(".book-cover");
    if(cov)cov.classList.add("book-cover-in")}
  if(_book.page===_book.pages.length-1&&!pg.cover){
    var w=document.createElement("div");
    w.className="book-endmatter";w.innerHTML=bookEndMatter();
    si.appendChild(w);
    bindMarkDone(_book.num);
  }
  state.lessonPage=_book.page;
  persistLessonPage(_book.num,_book.page,_book.pages.length,pg.anchor,pg.part);
  if(_book.page===_book.pages.length-1)recordGuestLessonEnd(_book.num);
  bookSyncNav();bookFit();
}
function bookFlipEnd(){
  if(_book.raf){cancelAnimationFrame(_book.raf);_book.raf=0}
  var lf=document.querySelector(".book-leaf");if(lf)lf.remove();
  _book.flip=false;
}
/* Page turn leaf: stiff sheet rotating from the spine with a gentle bend in
   the outer strip — same motion as the live book, no shadows. */
function bookClipHalf(poly,px,nx,keepPos){
  var out=[];
  for(var i=0;i<poly.length;i++){
    var a=poly[i],b=poly[(i+1)%poly.length];
    var da=(a[0]-px)*nx,db=(b[0]-px)*nx;
    var ai=keepPos?da>=0:da<=0,bi=keepPos?db>=0:db<=0;
    if(ai)out.push(a);
    if(ai!==bi){var t=da/(da-db);out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}
  }
  return out;
}
function bookPoly(poly){
  return "polygon("+poly.map(function(p){
    return p[0].toFixed(1)+"px "+p[1].toFixed(1)+"px"}).join(",")+")";
}
function bookMakeLeaf(dir,oldHTML,oldScale,W,H,G){
  var leaf=document.createElement("div");
  leaf.className="book-leaf";
  var rect=[[0,0],[W,0],[W,H],[0,H]];
  function pageCopy(){
    var inner=document.createElement("div");
    inner.className="book-sheet-inner lesson-body";
    if(oldScale<1){inner.style.height=(H/oldScale)+"px";
      inner.style.transform="scale("+oldScale+")";
      inner.style.transformOrigin="top center"}
    inner.innerHTML=oldHTML;
    return inner;
  }
  var main=document.createElement("div");main.className="book-leaf-main";
  main.appendChild(pageCopy());
  var wrap=document.createElement("div");wrap.className="book-leaf-wrap";
  var tip=document.createElement("div");tip.className="book-leaf-tip";
  tip.appendChild(pageCopy());
  wrap.appendChild(tip);leaf.appendChild(main);leaf.appendChild(wrap);
  var spineX=dir>0?0:W;
  var grabDist=Math.max(40,dir>0?G.x:(W-G.x));
  var bendX=dir>0?Math.max(0.55*W,Math.min(0.8*W,G.x-0.2*W))
                 :Math.min(0.45*W,Math.max(0.2*W,G.x+0.2*W));
  var npx=dir>0?1:-1,keepTip=(G.x-bendX)*npx>=0;
  function setFold(D){
    var ratio=dir>0?D.x/grabDist:(W-D.x)/grabDist;
    ratio=Math.max(-1,Math.min(1,ratio));
    var th=Math.acos(ratio),deg=th*180/Math.PI;
    var rot=dir>0?-deg:deg,origin=spineX+"px center";
    main.style.transformOrigin=origin;
    main.style.transform="rotateY("+rot+"deg)";
    wrap.style.transformOrigin=origin;
    wrap.style.transform="rotateY("+rot+"deg)";
    var mainPoly=bookClipHalf(rect,bendX,npx,!keepTip);
    var tipPoly=bookClipHalf(rect,bendX,npx,keepTip);
    main.style.clipPath=mainPoly.length>=3?bookPoly(mainPoly):"polygon(0 0,0 0,0 0)";
    tip.style.clipPath=tipPoly.length>=3?bookPoly(tipPoly):"polygon(0 0,0 0,0 0)";
    var psi=8*Math.sin(th);
    tip.style.transformOrigin=bendX.toFixed(1)+"px center";
    tip.style.transform="rotateY("+(-psi).toFixed(1)+"deg)";
    main.style.visibility=th>Math.PI/2?"hidden":"visible";
    tip.style.visibility=(th+psi*Math.PI/180)>Math.PI/2?"hidden":"visible";
  }
  setFold(G);
  return {leaf:leaf,setFold:setFold};
}
function bookGoTo(j){
  if(j===_book.page||j<0||j>=_book.pages.length)return;
  if(_book.flip)bookFlipEnd();
  var si=$("#bookSheetInner"),sw=$("#bookSheetWrap");
  if(!si||!sw)return;
  if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches){
    _book.page=j;bookRenderPage();return;
  }
  var dir=j>_book.page?1:-1;
  var oldHTML=si.innerHTML.replace('id="mark-done"','');
  var oldScale=_book.scale||1,W=sw.clientWidth,H=sw.clientHeight;
  var G=dir>0?{x:W-8,y:H-8}:{x:8,y:H-8};
  var toD=dir>0?{x:-G.x,y:H*0.5}:{x:W+(W-G.x),y:H*0.5};
  _book.flip=true;_book.page=j;bookRenderPage();
  var made=bookMakeLeaf(dir,oldHTML,oldScale,W,H,G);
  sw.appendChild(made.leaf);
  var t0=performance.now(),dur=430;
  function step(t){
    var k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);
    made.setFold({x:G.x+(toD.x-G.x)*e,y:G.y+(toD.y-G.y)*e});
    if(k<1)_book.raf=requestAnimationFrame(step);
    else{_book.raf=0;made.leaf.remove();_book.flip=false}
  }
  _book.raf=requestAnimationFrame(step);
}
function bookNav(d){bookGoTo(_book.page+d)}
function viewLesson(num){
  var l=lessonByNum(num);
  if(!l)return '<div class="page-head"><h1>'+T("Lesson not found","Lesson nahi mila")+'</h1><p>'+T("That lesson does not exist.","Aisa koi lesson nahi hai.")+'</p></div>'+
    '<a class="btn btn-quiet" href="#/lessons">'+T("All lessons","Saare lessons")+'</a>';
  var phase=phaseOf(num),phaseIdx=PHASES.indexOf(phase),cur=currentLesson();
  var head='<a class="back-link" href="#/lessons">← '+T("All lessons","Saare lessons")+"</a>";
  if(isLocked(num)){
    var lessonPills='<div class="lesson-pills"><span class="pill">Lesson '+num+" of 40</span>"+
     '<span class="pill">'+T("Phase ","Hissa ")+(phaseIdx+1)+" · "+esc(phaseName(phase))+"</span>"+
     '<span class="pill">'+LOCK_SVG+"Locked</span></div>";
    return '<div class="lesson-col p-wrap">'+head+
     '<div class="lesson-card"><div class="lesson-head">'+lessonPills+
     "<h1>"+esc(l.title)+"</h1><p>"+esc(l.description)+"</p></div>"+
     '<div class="gate" style="box-shadow:none;border:1px solid var(--line)"><span class="pill">All 40 lessons unlocked</span>'+
     "<h2>Open this lesson</h2>"+
     "<p>All lessons are unlocked. Log in to save your progress.</p>"+
     '<a class="btn" href="#/profile">Log in</a></div></div></div>';
  }
  var langToggle='<div class="lang-toggle" role="group" aria-label="Lesson language">'+
   '<button data-lang="en" class="'+(state.lang==="en"?"active":"")+'">English</button>'+
   '<button data-lang="hi" class="'+(state.lang==="hi"?"active":"")+'">Hinglish</button></div>';
  return '<div class="book-col p-wrap"><div class="book-top">'+head+langToggle+"</div>"+
   '<div class="book-sheet-wrap" id="bookSheetWrap">'+
   '<div class="book-sheet" id="bookSheet">'+
   '<div class="book-sheet-inner lesson-body" id="bookSheetInner"></div></div>'+
   '<span class="book-zone-ind book-zone-ind--prev" aria-hidden="true">‹</span>'+
   '<span class="book-zone-ind book-zone-ind--next" aria-hidden="true">›</span></div>'+
   '<div class="book-footer">'+
   '<button type="button" class="btn btn-quiet book-nav-btn" id="book-prev">← '+T('<span class="bn-long">Previous page</span><span class="bn-short">Prev</span>','<span class="bn-long">Pichhla page</span><span class="bn-short">Pichhla</span>')+'</button>'+
   '<div class="book-foot-center">'+
   '<span class="page-ind" id="bookPageLabel"></span></div>'+
   '<button type="button" class="btn book-nav-btn" id="book-next">'+T('<span class="bn-long">Next page</span><span class="bn-short">Next</span>','<span class="bn-long">Agla page</span><span class="bn-short">Agla</span>')+' →</button>'+
   "</div></div>";
}
function lessonActions(l){
  var done=isDone(l);
  return '<div class="lesson-actions">'+
   (done?'<span class="done-note">'+T("Lesson done ✓","Lesson ho gaya ✓")+'</span>'
        :'<button class="btn" id="mark-done">'+T("Mark lesson done","Lesson ho gaya mark karo")+'</button>')+
   '<a class="btn btn-quiet" href="#/quiz/'+l.num+'">'+T("Take the quiz","Quiz do")+'</a></div>';
}
function bindMarkDone(num){
  var md=$("#mark-done");
  if(md)md.onclick=function(){
    if(!state.user){loginPrompt(T("Log in to save progress","Progress save karne ke liye log in karo"),
      T("Progress is saved on your account, so it follows you to any device. Log in first, then mark this lesson done.","Progress tumhare account me save hota hai, isliye har device par saath rehta hai. Pehle log in karo, phir lesson ho gaya mark karo."));return}
    var l=lessonByNum(num);state.progress.lessonsDone[l.id]=true;saveProgress();
    toast(isHi()?("Lesson "+num+" ho gaya."):("Lesson "+num+" done."));render();
  };
}
function bindLesson(num){
  Array.prototype.forEach.call(document.querySelectorAll("[data-lang]"),function(b){
    b.onclick=function(){if(state.lang===b.getAttribute("data-lang"))return;
      capturePill(b);_bookLangNext=true;
      state.lang=b.getAttribute("data-lang");saveUi({lang:state.lang});
      document.documentElement.setAttribute("data-lang",state.lang);render()}});
  var sw=$("#bookSheetWrap");
  if(!sw)return; /* locked lesson */
  if(!lessonData(num)){
    var si=$("#bookSheetInner");
    if(si)si.innerHTML='<div class="book-loading"><span class="load-note">'+
      '<span class="load-dot"></span>Loading lesson '+num+'…</span></div>';
    var lb=$("#bookPageLabel");if(lb)lb.textContent=T("Loading…","Load ho raha hai…");
    ensureLesson(num).then(function(){
      var r=parseRoute();
      if(r.name==="lesson"&&r.arg===num)render();
    }).catch(function(){
      var si2=$("#bookSheetInner");
      if(si2)si2.innerHTML='<div class="book-loading"><span class="load-note">'+
        (isHi()?("Lesson "+num+" load nahi hua. Connection check karke dobara try karo."):("Lesson "+num+" could not load. Check your connection and try again."))+"</span>"+
        '<button type="button" class="btn" id="book-retry">'+T("Try again","Dobara try karo")+'</button></div>';
      var rb=$("#book-retry");
      if(rb)rb.onclick=function(){render()};
    });
    return;
  }
  var l=lessonByNum(num);
  _book.num=num;_book.lang=state.lang;_book.flip=false;
  if(_book.coverKey!==num+state.lang){_book.coverKey=num+state.lang;_book.coverShown=false}
  var sameLesson=(_book.openNum===num&&_book.pages.length>0);
  var livePage=sameLesson?_book.pages[state.lessonPage||0]:null;
  var saved=savedLessonResume(num);
  _book.openNum=num;
  _book.blocks=bookParseBlocks(lessonContentHtml(num,l));
  bookBuildFlow();
  /* Exact resume by content anchor: reopening, reload, language switch
     and viewport changes land on the page containing the exact block
     left behind — cover, mid-lesson, last page and done lessons alike. */
  var anchor=sameLesson?(livePage?livePage.anchor:null):saved.anchor;
  var resume=sameLesson?(state.lessonPage||0):saved.page;
  if(anchor!=null&&anchor>=0){
    for(var pi=1;pi<_book.pages.length;pi++){
      var pg=_book.pages[pi];
      if(anchor>=pg.anchor&&anchor<=pg.end){resume=pi;break}
      if(pg.anchor>anchor){resume=Math.max(1,pi-1);break}
      resume=pi;
    }
  }else if(anchor===-1)resume=0;
  _book.page=Math.max(0,Math.min(resume,_book.pages.length-1));
  bookRenderPage();
  $("#book-prev").onclick=function(){bookNav(-1)};
  $("#book-next").onclick=function(){
    if(this.dataset.endAction==="quiz"){confirmQuizStart(String(num));return}
    bookNav(1)};
  /* tap zones: left 40% previous, right 40% next, middle is the spine */
  var zone=null;
  sw.addEventListener("pointerdown",function(e){
    if(e.button!==undefined&&e.button!==0)return;
    zone={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};
  });
  sw.addEventListener("pointermove",function(e){
    if(zone&&e.pointerId===zone.id&&
       (Math.abs(e.clientX-zone.x)>8||Math.abs(e.clientY-zone.y)>8))zone.moved=true;
  });
  sw.addEventListener("pointerup",function(e){
    var z=zone;zone=null;
    if(!z||e.pointerId!==z.id)return;
    var dx=e.clientX-z.x,dy=e.clientY-z.y;
    if(e.target.closest&&e.target.closest("a,button,input,textarea,select"))return;
    if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.4&&e.pointerType!=="mouse"){
      bookNav(dx<0?1:-1);return;
    }
    if(z.moved||Math.abs(dx)>8||Math.abs(dy)>8)return;
    var r=sw.getBoundingClientRect(),x=e.clientX-r.left;
    if(x<0.4*r.width)bookNav(-1);
    else if(x>0.6*r.width)bookNav(1);
  });
  sw.addEventListener("pointercancel",function(){zone=null});
  clearTimeout(_bookResizeTimer);
}
window.addEventListener("resize",function(){
  if(!$("#bookSheetWrap"))return;
  clearTimeout(_bookResizeTimer);
  _bookResizeTimer=setTimeout(function(){
    if(!$("#bookSheetWrap"))return;
    var _anchor=_book.pages[_book.page]?_book.pages[_book.page].anchor:null;
    bookBuildFlow();
    if(_anchor!=null&&_anchor>=0){
      for(var pi=1;pi<_book.pages.length;pi++){
        var pg=_book.pages[pi];
        if(_anchor>=pg.anchor&&_anchor<=pg.end){_book.page=pi;break}
        if(pg.anchor>_anchor){_book.page=Math.max(1,pi-1);break}
        _book.page=pi;
      }
    }else if(_anchor===-1)_book.page=0;
    _book.page=Math.max(0,Math.min(_book.page,_book.pages.length-1));
    bookRenderPage();
  },220);
});
document.addEventListener("keydown",function(e){
  if(!$("#bookSheetWrap"))return;
  if($("#modal-veil").classList.contains("show")||
     $("#search-overlay").classList.contains("show"))return;
  if(e.key==="ArrowRight")bookNav(1);
  else if(e.key==="ArrowLeft")bookNav(-1);
});

/* ---------- quizzes ---------- */
function quizQuestions(q){
  if(state.lang==="hi"&&window.FF_QUIZ_HI&&FF_QUIZ_HI[q.id])return FF_QUIZ_HI[q.id];
  return q.questions_en;
}
function langToggleHtml(){
  return '<div class="lang-toggle" role="group" aria-label="Quiz language">'+
   '<button data-quiz-lang="en" class="'+(state.lang==="en"?"active":"")+'">English</button>'+
   '<button data-quiz-lang="hi" class="'+(state.lang==="hi"?"active":"")+'">Hinglish</button></div>';
}
function planDailyNum(){
  var cur=currentLesson();
  return cur?cur.num:QUIZZES.length;
}
function dailyQuiz(){
  var now=new Date(),start=new Date(now.getFullYear(),0,0);
  var day=Math.floor((now-start)/86400000);
  var idx=planDailyNum()-1,q=QUIZZES[idx];
  var offset=day%6;
  return {quiz:q,num:idx+1,offset:offset,
    questions:quizQuestions(q).slice(offset,offset+5)};
}
function viewQuizzes(){
  var passed=quizzesPassedCount();
  var pct=Math.round(passed/QUIZZES.length*100);
  var firstOpen=QUIZZES.filter(function(q){return !quizPassed(q)})[0];
  var rows=QUIZZES.map(function(q,i){
    var num=i+1,done=quizPassed(q),locked=isLocked(num),cur=firstOpen&&q.id===firstOpen.id&&!locked;
    var hist=state.progress.quizHistory[q.id]||[];
    var best=hist.length?Math.max.apply(null,hist.map(function(h){return h.pct})):null;
    var status=done?"Passed":cur?"Up next":locked?"Locked":"Later";
    var pill=status==="Later"?"":'<span class="pill'+(cur?" pill-cur":done?" pill-done":locked?" pill-locked":"")+'">'+
      (locked?LOCK_SVG:"")+statusLabel(status)+(done?" ✓":"")+"</span>";
    return '<a class="mini-card'+(cur?" current-card":locked?" locked-card":"")+
     '" href="#/quiz/'+num+'" aria-label="Quiz '+num+": "+esc(lessonTitle(lessonByNum(num)))+(status==="Later"?"":". "+status)+'">'+
     '<span class="mini-top">'+pill+'<span class="mini-num">'+(num<10?"0":"")+num+"</span></span>"+
     "<h3>"+esc(lessonTitle(lessonByNum(num)))+"</h3>"+
     "<p>"+(isHi()?("Lesson "+num+" par 10 sawal: "+esc(lessonTitle(lessonByNum(num)))+". Har jawab apni wajah bhi batata hai."):("10 questions on lesson "+num+": "+esc(lessonByNum(num).title)+". Every answer explains itself."))+"</p>"+
     '<span class="mini-foot"><span>'+(best!=null?T("Best score ","Sabse achha score ")+best+"%":T("Not attempted yet","Abhi try nahi kiya"))+
     '</span><span class="mini-arrow" aria-hidden="true">→</span></span></a>';
  }).join("");
  return '<div class="p-wrap"><div class="p-headrow"><h1>Quizzes</h1>'+
   '<span class="pill">40 quizzes · '+T("10 questions each","har ek me 10 sawal")+'</span>'+
   '<div class="p-head-actions p-head-actions-wide">'+'<span class="progress-pill"><span><b>'+passed+"</b> / "+QUIZZES.length+T(" passed"," pass")+'</span>'+
   '<span class="progress-track" role="progressbar" aria-valuenow="'+pct+
   '" aria-valuemin="0" aria-valuemax="100" aria-label="Quiz progress">'+
   '<span class="progress-fill" style="width:'+pct+'%"></span></span></span>'+
   "</div></div>"+
   '<div class="card-grid">'+rows+"</div></div>";
}
function quizKindValid(kind){
  if(kind==="daily")return true;
  if(!/^\d+$/.test(String(kind)))return false;
  var num=parseInt(kind,10);
  return !!QUIZZES[num-1]&&!!lessonByNum(num);
}
function quizNotFoundHtml(){
  return '<div class="page-head"><h1>Quiz not found</h1>'+
   '<p>That quiz does not exist.</p></div>'+
   '<a class="btn btn-quiet" href="#/quizzes">'+T("All quizzes","Saare quizzes")+'</a>';
}
function startQuiz(kind){
  if(kind==="daily"){
    var d=dailyQuiz();
    state.quiz={title:T("Daily quiz — lesson ","Roz ka quiz — lesson ")+d.num,questions:d.questions,idx:0,answers:[],picked:null,quizId:null,num:d.num,daily:true,
      qidx:d.questions.map(function(_,i){return d.offset+i})};
  }else{
    var num=parseInt(kind,10),q=QUIZZES[num-1];
    if(!q){state.quiz=null;return null}
    state.quiz={title:"Quiz "+num+": "+lessonTitle(lessonByNum(num)),
      questions:quizQuestions(q),idx:0,answers:[],picked:null,quizId:q.id,num:num,daily:false,
      qidx:quizQuestions(q).map(function(_,i){return i})};
  }
  return state.quiz;
}
/* Quiz instructions popup: every quiz link (list, home plan, lesson,
   search) asks first — name, question count, pass mark — then Start
   opens exactly that quiz. Result-screen retry skips it on purpose:
   the learner just read the instructions and the explanations. */
function confirmQuizStart(kind){
  if(!quizKindValid(kind))return;
  var daily=kind==="daily";
  var num=daily?planDailyNum():parseInt(kind,10);
  var title=daily?T("Daily quiz","Roz ka quiz")
    :"Quiz "+num+": "+lessonTitle(lessonByNum(num));
  var count=daily?5:10;
  showModal("<h2>"+esc(title)+"</h2>"+
   '<ul class="quiz-intro-list">'+
   "<li><b>"+count+"</b> "+T("questions","sawal")+
     (daily?T(" from Lesson "," Lesson ")+num:"")+"</li>"+
   "<li>"+T("Pass mark","Pass mark")+" <b>"+PASS_PERCENT+"%</b></li>"+
   "<li>"+T("Every answer explains itself, right or wrong.",
     "Har jawab apni wajah batata hai, sahi ho ya galat.")+"</li>"+
   "<li>"+(state.user?T("Your score saves on your account.",
     "Score tumhare account me save hoga.")
     :T("Log in to save your score on your account.",
     "Score save karne ke liye log in karo."))+"</li></ul>"+
   '<div class="modal-actions"><button class="btn btn-quiet" id="m-cancel">'+
   T("Cancel","Cancel")+'</button>'+
   '<button class="btn" id="m-start-quiz">'+T("Start quiz","Quiz shuru karo")+
   "</button></div>");
  $("#m-cancel").onclick=hideModal;
  $("#m-start-quiz").onclick=function(){
    hideModal();
    var target="#/quiz/"+kind;
    if(location.hash===target){startQuiz(kind);if(state.quiz)state.quiz.kind=kind;render()}
    else location.hash=target;
  };
}
document.addEventListener("click",function(e){
  var a=e.target.closest?e.target.closest('a[href^="#/quiz/"]'):null;
  if(!a)return;
  var kind=a.getAttribute("href").slice(7);
  if(!quizKindValid(kind))return;
  e.preventDefault();
  confirmQuizStart(kind);
},true);
function viewQuiz(kind){
  if(!quizKindValid(kind)){state.quiz=null;return quizNotFoundHtml()}
  if(kind!=="daily"&&isLocked(parseInt(kind,10))){
    var l=lessonByNum(parseInt(kind,10));
    return '<div class="quiz-col p-wrap"><a class="back-link" href="#/quizzes">← '+T("All quizzes","Saare quizzes")+'</a>'+
     '<div class="gate"><span class="pill">All quizzes unlocked</span><h2>Open this quiz</h2>'+
     "<p>This quiz belongs to lesson "+l.num+": "+esc(l.title)+
     ". Log in to save your scores.</p>"+
     '<a class="btn" href="#/profile">Log in</a></div></div>';
  }
  if(!_dataCoreReady){
    return '<div class="quiz-col p-wrap">'+(kind==="daily"
       ?'<a class="back-link" href="#/home">← Home</a>'
       :'<a class="back-link" href="#/quizzes">← '+T("All quizzes","Saare quizzes")+'</a>')+
     '<section class="quiz-card"><span class="load-note" id="quiz-loading">'+
     '<span class="load-dot"></span>Loading questions…</span></section></div>';
  }
  if(state.lang==="hi"&&!window.FF_QUIZ_HI){
    return '<div class="quiz-col p-wrap">'+(kind==="daily"
       ?'<a class="back-link" href="#/home">← Home</a>'
       :'<a class="back-link" href="#/quizzes">← '+T("All quizzes","Saare quizzes")+'</a>')+
     '<section class="quiz-card"><span class="load-note" id="quiz-loading">'+
     '<span class="load-dot"></span>Loading Hinglish questions…</span></section></div>';
  }
  if(!state.quiz||state.quiz.kind!==kind){startQuiz(kind);if(state.quiz)state.quiz.kind=kind}
  var s=state.quiz;
  if(!s||!s.questions||!s.questions.length)return quizNotFoundHtml();
  if(s.idx>=s.questions.length)return quizResult(s);
  var q=s.questions[s.idx];
  var answered=s.answers.filter(function(a){return a!=null}).length;
  var pct=Math.round(answered/s.questions.length*100);
  var opts=q.options.map(function(o,i){
    var cls="q-opt";
    if(s.picked!=null){if(i===q.answer)cls+=" correct";else if(i===s.picked)cls+=" wrong"}
    return '<button class="'+cls+'" data-opt="'+i+'"'+(s.picked!=null?" disabled":"")+
     ' aria-label="Option '+"ABCD"[i]+": "+esc(o)+'">'+
     '<span class="q-letter" aria-hidden="true">'+"ABCD"[i]+"</span><span>"+esc(o)+"</span></button>";
  }).join("");
  var feedback="";
  if(s.picked!=null){
    var right=s.picked===q.answer;
    feedback='<div class="q-feedback'+(right?" ok":"")+'"><b>'+(right?T("Correct ✓","Sahi hai ✓"):T("Not quite.","Bilkul sahi nahi."))+"</b><p>"+
      esc(q.explanation)+'</p></div><div class="q-next"><button class="btn" id="q-next">'+
      (s.idx===s.questions.length-1?T("See result","Result dekho"):T("Next question","Agla sawal"))+"</button></div>";
  }
  return '<div class="quiz-col p-wrap">'+(s.daily
     ?'<a class="back-link" href="#/home">← Home</a>'
     :'<a class="back-link" href="#/quizzes">← '+T("All quizzes","Saare quizzes")+'</a>')+
   '<section class="quiz-card'+(_quizJustAnswered?" just-answered":"")+'"><div class="q-top">'+
   (s.daily?"":'<span class="pill">Quiz '+s.num+"</span>")+'<span class="pill neutral">'+T("Question ","Sawal ")+(s.idx+1)+T(" of "," / ")+s.questions.length+"</span>"+langToggleHtml()+"</div>"+
   "<h1>"+esc(s.title)+"</h1>"+
   '<div class="q-progress"><div class="progress-track" role="progressbar" aria-valuenow="'+pct+
   '" aria-valuemin="0" aria-valuemax="100" aria-label="Quiz progress"><div class="progress-fill" style="width:'+
   pct+'%"></div></div><span>'+answered+T(" of "," / ")+s.questions.length+T(" answered"," jawab diye")+"</span></div>"+
   '<p class="q-text">'+esc(q.q)+'</p><div class="q-options">'+opts+"</div>"+
   
   feedback+"</section></div>";
}
function quizResult(s){
  var score=s.answers.filter(function(a,i){return a===s.questions[i].answer}).length;
  var total=s.questions.length,pct=Math.round(score/total*100),passed=pct>=PASS_PERCENT;
  if(!s.saved){
    s.saved=true;
    /* Per-question answers (picked option index only) + language +
       question indices, so the profile history PDF can rebuild the
       exact attempt from quiz data. Questions are fixed-order; qidx
       also covers the daily quiz slice. */
    var attempt={score:score,total:total,pct:pct,at:Date.now(),
      ans:s.questions.map(function(_,i){
        return s.answers[i]==null?-1:s.answers[i]}),
      lang:state.lang==="hi"?"hi":"en",
      qs:(s.qidx&&s.qidx.length===total)?s.qidx.slice()
        :s.questions.map(function(_,i){return i})};
    if(state.user&&s.quizId){
      if(passed)state.progress.quizzesPassed[s.quizId]=true;
      var h=state.progress.quizHistory[s.quizId]||[];
      h.push(attempt);
      state.progress.quizHistory[s.quizId]=h;
      saveProgress();
    }else if(state.user&&s.daily){
      if(!Array.isArray(state.progress.dailyHistory))
        state.progress.dailyHistory=[];
      state.progress.dailyHistory.push(
        Object.assign({num:s.num},attempt));
      saveProgress();
    }
    recordQuizActivity(s,score,total,pct);
  }
  var wrong=s.questions.map(function(q,i){return {q:q,i:i,picked:s.answers[i]}})
    .filter(function(w){return w.picked!==w.q.answer});
  var wrongHtml='<section class="wrong-list" aria-label="Questions to revise">'+
   "<h2>"+(wrong.length?T("Wrong answers \u2014 revision","Galat jawab \u2014 revision"):T("All correct","Sab sahi"))+"</h2>"+
   (wrong.length?wrong.map(function(w){
     return '<div class="wrong-item"><p class="wq">Q'+(w.i+1)+". "+esc(w.q.q)+"</p>"+
      "<p>"+T("Your answer: ","Tumhara jawab: ")+esc(w.picked!=null?w.q.options[w.picked]:"\u2014")+"</p>"+
      '<p class="wcorrect">'+T("Correct answer: ","Sahi jawab: ")+"<b>"+esc(w.q.options[w.q.answer])+"</b></p>"+
      (w.q.explanation?'<p class="wexp">'+esc(w.q.explanation)+"</p>":"")+"</div>"}).join("")
    :'<p class="wrong-ok">'+T("Nothing to revise \u2014 every answer was right.","Revision ke liye kuch nahi \u2014 har jawab sahi tha.")+'</p>')+"</section>";
  var saveNote=state.user?(s.daily?T("Today's plan now shows the daily quiz as done.","Aaj ke plan me roz ka quiz ho gaya dikhega.")
      :T("Your score is saved on your account.","Tumhara score account me save ho gaya hai."))
    :T("Log in to save this score on your account.","Score account me save karne ke liye log in karo.");
  return '<div class="quiz-col p-wrap">'+(s.daily
     ?'<a class="back-link" href="#/home">← Home</a>'
     :'<a class="back-link" href="#/quizzes">← '+T("All quizzes","Saare quizzes")+'</a>')+
   '<section class="quiz-card"><div class="result">'+
   '<span class="pill'+(passed?"":" retry")+'">'+(passed?statusLabel("Passed")+" ✓":T("Pass mark ","Pass mark ")+PASS_PERCENT+"%")+"</span>"+
   "<h1>"+(passed?T("Quiz passed.","Quiz pass ho gaya."):T("Keep going.","Lage raho."))+"</h1>"+
   '<div class="score">'+score+" / "+total+"</div>"+
   '<div class="progress-track" role="progressbar" aria-valuenow="'+pct+
   '" aria-valuemin="0" aria-valuemax="100" aria-label="Your score"><div class="progress-fill" style="width:'+
   pct+'%"></div></div>'+
   "<p>"+pct+"% — "+(passed?(isHi()?(PASS_PERCENT+"% pass mark paar ho gaya."):("that clears the "+PASS_PERCENT+"% pass mark."))
     :(isHi()?("pass hone ke liye "+PASS_PERCENT+"% chahiye. Explanations padho aur dobara try karo."):("you need "+PASS_PERCENT+"% to pass. Read the explanations and try again.")))+
   " "+saveNote+"</p>"+
   '<div class="result-actions"><button class="btn" id="q-retry">'+T("Try again","Dobara try karo")+'</button>'+
   (s.daily?'<a class="btn btn-quiet" href="#/quizzes">'+T("All quizzes","Saare quizzes")+'</a>'
     :'<a class="btn btn-quiet" href="#/lesson/'+s.num+'">'+T("Back to lesson ","Lesson par wapas ")+s.num+'</a>')+
   "</div>"+wrongHtml+"</div></section></div>";
}
function bindQuizLang(){
  Array.prototype.forEach.call(document.querySelectorAll("[data-quiz-lang]"),function(b){
    b.onclick=function(){
      var lang=b.getAttribute("data-quiz-lang");
      if(lang===state.lang)return;
      capturePill(b);_quizSwapNext=true;
      state.lang=lang;saveUi({lang:lang});
      document.documentElement.setAttribute("data-lang",lang);
      var swap=function(){
        var s=state.quiz;
        if(s){
          if(s.daily)s.questions=dailyQuiz().questions;
          else if(s.quizId){
            var q=QUIZZES.filter(function(x){return x.id===s.quizId})[0];
            if(q)s.questions=quizQuestions(q);
          }
        }
        render();
      };
      if(lang==="hi")ensureQuizHi().then(swap).catch(function(){render()});
      else swap();
    }});
}
function bindQuiz(kind){
  if(!quizKindValid(kind))return;
  if(!_dataCoreReady){
    ensureDataCore().then(function(){
      var r=parseRoute();
      if(r.name==="quiz"&&String(r.arg)===String(kind))render();
    }).catch(function(){
      var el=$("#quiz-loading");
      if(el)el.innerHTML='<span class="load-note">'+T("Questions could not load. Check your connection and try again.","Sawal load nahi hue. Connection check karke dobara try karo.")+'</span>'+
        '<p style="margin-top:14px"><button type="button" class="btn" id="quiz-retry">'+T("Try again","Dobara try karo")+'</button></p>';
      var rb=$("#quiz-retry");
      if(rb)rb.onclick=function(){render()};
    });
    return;
  }
  bindQuizLang();
  if($("#quiz-loading")){
    ensureQuizHi().then(function(){
      var r=parseRoute();
      if(r.name==="quiz"&&String(r.arg)===String(kind))render();
    }).catch(function(){
      var el=$("#quiz-loading");
      if(el)el.innerHTML=T('Hinglish questions could not load. ','Hinglish sawal load nahi hue. ')+
        '<button type="button" class="btn btn-quiet" id="quiz-hi-retry">'+T("Try again","Dobara try karo")+'</button>';
      var rb=$("#quiz-hi-retry");
      if(rb)rb.onclick=function(){render()};
    });
    return;
  }
  Array.prototype.forEach.call(document.querySelectorAll("[data-opt]"),function(b){
    b.onclick=function(){
      var s=state.quiz;if(!s||s.picked!=null)return;
      s.picked=parseInt(b.getAttribute("data-opt"),10);
      s.answers[s.idx]=s.picked;_quizJustAnswered=true;render();
      _quizJustAnswered=false;
    }});
  var next=$("#q-next");
  if(next)next.onclick=function(){if(!state.quiz)return;state.quiz.idx++;state.quiz.picked=null;
    if(state.quiz.idx>=state.quiz.questions.length)_resultNext=true;
    else _quizSwapNext=true;
    render();window.scrollTo({top:0,behavior:"instant"})};
  var retry=$("#q-retry");
  if(retry)retry.onclick=function(){startQuiz(kind);if(!state.quiz)return;state.quiz.kind=kind;
    _quizSwapNext=true;render();window.scrollTo({top:0,behavior:"instant"})};
}


/* ---------- teardowns ---------- */
function tdApps(){return Object.keys(TEARDOWN_APPS)}
/* Har app ke kul inspectable hisse (sab screens ke hotspots; WhatsApp
   chat ke 8 WA_COMPONENTS + status ke 5). List card par yahi kaam ki
   baat hai, widgets ki ginati nahi. */
var TD_PART_COUNTS={"WhatsApp":13,"Instagram":13,"Swiggy-style":11,"Settings":14,
 "Login":11,"YouTube":16,"Spotify":22,"Amazon":17,"Gmail":16,"Netflix":12,
 "Calculator":5,"Notes":6,"Tasks":5};
var TD_ACCENTS={"WhatsApp":"#008069","Instagram":"#c13584","Swiggy-style":"#fc8019",
 "Settings":"#5b5bd6","Login":"#02569B","YouTube":"#c00","Spotify":"#1a9e4b",
 "Amazon":"#e47911","Gmail":"#c5221f","Netflix":"#b00610","Calculator":"#1a73e8",
 "Notes":"#b8860b","Tasks":"#1a73e8"};
function tdThumbHtml(app){
  return '<span class="td-thumb" style="--td-accent:'+(TD_ACCENTS[app]||"#555")+
   '" aria-hidden="true"><span class="td-thumb-bar"></span>'+
   '<span class="td-thumb-initial">'+esc(app.charAt(0))+"</span>"+
   '<span class="td-thumb-line w70"></span><span class="td-thumb-line"></span>'+
   '<span class="td-thumb-grid"><i></i><i></i><i></i><i></i><i></i><i></i></span>'+
   '<span class="td-thumb-line w50"></span></span>';
}
function viewTeardowns(){
  var cats=["All","Chat","Social","Food","Shopping","Media","Utility"];
  var filters='<div class="filter-row td-filter-row" role="group" aria-label="Filter by category">'+
    cats.map(function(c){return '<button class="filter-btn'+(state.tdFilter===c?" active":"")+
      '" data-td-filter="'+c+'">'+c+"</button>"}).join("")+"</div>";
  var apps=tdApps().filter(function(a){
    return state.tdFilter==="All"||TD_CATEGORIES[a]===state.tdFilter});
  var rows=apps.map(function(app){
    var screens=TEARDOWN_APPS[app];
    return '<a class="mini-card td-card" href="#/teardown/'+encodeURIComponent(app)+'">'+
     tdThumbHtml(app)+
     '<span class="td-card-body"><span class="td-card-cat">'+
     esc(TD_CATEGORIES[app]||"App")+"</span>"+
     "<h3>"+esc(app)+"</h3>"+
     "<p>"+screens.map(function(s){return esc(s[0])}).join(", ")+"</p>"+
     '<span class="mini-foot"><span><b>'+(TD_PART_COUNTS[app]||screens.length)+
     " parts to learn</b> · "+screens.length+(screens.length===1?" screen":" screens")+
     '</span><span class="mini-arrow" aria-hidden="true">→</span></span></span></a>';
  }).join("");
  var totalScreens=tdApps().reduce(function(a,app){return a+TEARDOWN_APPS[app].length},0);
  var shownScreens=apps.reduce(function(a,app){return a+TEARDOWN_APPS[app].length},0);
  var countLabel=state.tdFilter==="All"
    ? tdApps().length+" apps · "+totalScreens+" screens"
    : apps.length+" of "+tdApps().length+" apps · "+shownScreens+
      (shownScreens===1?" screen":" screens");
  return '<div class="p-wrap"><div class="p-headrow"><h1>App teardowns</h1>'+
   '<span class="pill">'+countLabel+'</span>'+
   "</div>"+
   filters+
   (rows?'<div class="card-grid">'+rows+"</div>"
        :'<p class="empty">No apps in this category.</p>')+"</div>";
}
var WA_COMPONENTS={
 "appbar":{title:"Top bar",widget:"AppBar inside Scaffold",tree:"Scaffold > AppBar",
   what:"The bar at the top of almost every screen. In WhatsApp it holds the back arrow, photo, name and call buttons.",
   why:"Scaffold gives you this slot for free — you only fill it.",
   code:"Scaffold(\n  appBar: AppBar(\n    title: Text('Alex'),\n    actions: [\n      IconButton(\n        icon: Icon(Icons.call),\n        onPressed: () {},\n      ),\n    ],\n  ),\n)"},
 "avatar":{title:"Contact photo",widget:"CircleAvatar",tree:"AppBar > Row > CircleAvatar",
   what:"A round photo or initials.",
   why:"CircleAvatar is made for exactly this — profile pictures in chat lists, comments and headers. No manual clipping needed.",
   code:"CircleAvatar(\n  radius: 19,\n  backgroundImage:\n      NetworkImage(photoUrl),\n)"},
 "name":{title:"Name and status",widget:"Column with two Text widgets",tree:"AppBar > Row > Column",
   what:"Name on top, 'online' below it.",
   why:"Column stacks widgets vertically — this small two-line stack is the most common layout in real apps.",
   code:"Column(\n  crossAxisAlignment:\n      CrossAxisAlignment.start,\n  children: [\n    Text('Alex',\n        style: TextStyle(\n            fontWeight:\n                FontWeight.w600)),\n    Text('online',\n        style: TextStyle(fontSize: 12)),\n  ],\n)"},
 "date":{title:"Date chip",widget:"Container with rounded corners",tree:"Scaffold > body > Column > Container",
   what:"The small 'Today' label between messages.",
   why:"A Container with padding, a background colour and rounded corners — the basic building block for chips, badges and cards.",
   code:"Container(\n  padding: EdgeInsets.symmetric(\n      horizontal: 10, vertical: 4),\n  decoration: BoxDecoration(\n    color: Color(0xFFFDF3C6),\n    borderRadius:\n        BorderRadius.circular(8),\n  ),\n  child: Text('Today'),\n)"},
 "bubble-in":{title:"Incoming message",widget:"Align + Container",tree:"Scaffold > body > Column > Align (left)",
   what:"Messages from the other person sit on the left in white.",
   why:"Align pushes the bubble to one side; the Container gives it colour, padding and the rounded shape.",
   code:"Align(\n  alignment: Alignment.centerLeft,\n  child: Container(\n    padding: EdgeInsets.all(10),\n    decoration: BoxDecoration(\n      color: Colors.white,\n      borderRadius:\n          BorderRadius.circular(10),\n    ),\n    child: Text('See you tomorrow?'),\n  ),\n)"},
 "bubble-out":{title:"Your message",widget:"Align + Container",tree:"Scaffold > body > Column > Align (right)",
   what:"Your messages sit on the right in green.",
   why:"Same widgets as the incoming bubble — only the alignment and colour change. One small widget, reused with different settings.",
   code:"Align(\n  alignment: Alignment.centerRight,\n  child: Container(\n    padding: EdgeInsets.all(10),\n    decoration: BoxDecoration(\n      color: Color(0xFFD9FDD3),\n      borderRadius:\n          BorderRadius.circular(10),\n    ),\n    child: Text('Yes, for sure.'),\n  ),\n)"},
 "composer":{title:"Message box",widget:"TextField inside a rounded Container",tree:"Scaffold > bottomNavigationBar > Row > TextField",
   what:"Where you type. A TextField with no border, inside a white rounded box.",
   why:"Forms, search bars and comment boxes all start from this same widget.",
   code:"Expanded(\n  child: TextField(\n    decoration: InputDecoration(\n      hintText: 'Message',\n      border: InputBorder.none,\n    ),\n  ),\n)"},
 "send":{title:"Send button",widget:"FloatingActionButton (small)",tree:"Scaffold > bottomNavigationBar > Row > FloatingActionButton",
   what:"The round green button.",
   why:"FloatingActionButton is normally the big round button in a corner — here a smaller version sits beside the message box. Same widget, different size.",
   code:"FloatingActionButton.small(\n  backgroundColor:\n      Color(0xFF00A884),\n  onPressed: sendMessage,\n  child: Icon(Icons.send),\n)"}
};
var WA_TREE=["MaterialApp","  Scaffold","    AppBar","      Row","        CircleAvatar","        Column (name, status)",
 "    body: Column","      Container (date chip)","      Align left — incoming bubble",
 "      Align right — your bubble","    bottom bar: Row","      TextField (message box)",
 "      FloatingActionButton (send)"];
function highlightDart(code){
  var t=esc(code);
  return t.replace(/(&#39;(?:[^&]|&(?!#39;))*?&#39;|&quot;(?:[^&]|&(?!quot;))*?&quot;)|(\/\/[^\n]*)|(@[A-Za-z_]\w*)|\b(final|const|var|late|required|return|void|class|extends|implements|with|mixin|enum|import|export|library|part|of|if|else|for|while|do|switch|case|default|break|continue|new|this|super|get|set|async|await|yield|is|as|in|true|false|null|int|double|bool|String|dynamic)\b|\b(0x[0-9A-Fa-f]+|\d+(?:\.\d+)?)\b|\b([A-Z][A-Za-z0-9_]*)\b|([a-z_][A-Za-z0-9_]*)(?=\s*\()/g,
   function(m,s,com,ann,k,n,c,f){
     if(s)return '<span class="tok-s">'+s+"</span>";
     if(com)return '<span class="tok-c">'+com+"</span>";
     if(ann)return '<span class="tok-a">'+ann+"</span>";
     if(k)return '<span class="tok-k">'+k+"</span>";
     if(n)return '<span class="tok-n">'+n+"</span>";
     if(c)return '<span class="tok-a">'+c+"</span>";
     return '<span class="tok-f">'+f+"</span>";
   });
}
function waPhone(){
  function tap(id,inner,cls,style,inst){
    var on=state.tdSelected===id&&(!inst||state.tdInstance===inst);
    return '<button type="button" class="td-tap '+(cls||"")+(on?" selected":"")+
      '" data-td="'+id+'"'+(inst?' data-td-inst="'+inst+'"':"")+
      (style?' style="'+style+'"':"")+' aria-label="Inspect: '+WA_COMPONENTS[id].title+'">'+
      inner+"</button>";
  }
  function innerSel(id){return state.tdSelected===id?" selected":""}
  function innerTag(id){return ""}
  return '<div class="phone"><div class="phone-screen">'+
   tap("appbar",'<span class="wa-bar" style="display:flex">'+
     '<span data-td-inner="avatar" class="wa-avatar'+innerSel("avatar")+'">A'+innerTag("avatar")+"</span>"+
     '<span data-td-inner="name" class="wa-name-wrap'+innerSel("name")+
     '" style="display:block;min-width:0"><span class="wa-name" style="display:block">Alex</span>'+
     '<span class="wa-status">online</span>'+innerTag("name")+'</span></span>',"wa-bar-wrap")+
   '<div class="wa-body">'+
   tap("date",'<span class="wa-date">Today</span>',"","align-self:center;width:auto")+
   tap("bubble-in",'<span class="wa-bubble wa-in">Hey, is tomorrow plan fixed?'+
     '<span class="wa-time" style="display:block">9:41 am</span></span>',"","align-self:flex-start;width:auto;max-width:82%","in1")+
   tap("bubble-out",'<span class="wa-bubble wa-out">Yes, let us meet at 10. I will bring the code too.'+
     '<span class="wa-time" style="display:block">9:42 am ✓✓</span></span>',"","align-self:flex-end;width:auto;max-width:82%","out1")+
   tap("bubble-in",'<span class="wa-bubble wa-in">Perfect. Charge your laptop.'+
     '<span class="wa-time" style="display:block">9:43 am</span></span>',"","align-self:flex-start;width:auto;max-width:82%","in2")+
   tap("bubble-out",'<span class="wa-bubble wa-out">Done. Just reach on time.'+
     '<span class="wa-time" style="display:block">9:44 am ✓✓</span></span>',"","align-self:flex-end;width:auto;max-width:82%","out2")+
   tap("bubble-in",'<span class="wa-bubble wa-in">For sure. See you tomorrow then.'+
     '<span class="wa-time" style="display:block">9:45 am</span></span>',"","align-self:flex-start;width:auto;max-width:82%","in3")+
   "</div>"+
   '<div class="wa-composer">'+
   tap("composer",'<span class="wa-input" style="display:block">Message</span>',"","flex:1;width:auto")+
   tap("send",'<span class="wa-send"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 20v-6l8-2-8-2V4l19 8z"/></svg></span>',"","width:auto;flex:none")+
   "</div></div></div>";
}
function tdScreenTabs(app){
  var screens=TD_SCREENS[app];
  if(!screens||screens.length<2)return "";
  return '<div class="td-screen-tabs" role="group" aria-label="Screens">'+
   screens.map(function(s){
     return '<button type="button" class="td-tab-btn'+(state.tdScreen===s[0]?" active":"")+
      '" data-td-screen="'+s[0]+'">'+esc(s[1])+"</button>";
   }).join("")+"</div>";
}
function tdLiveNode(key){
  var item=FF_TD.TEARDOWNS[key];
  var idx=FF_TD.tdIndex(item);
  if(state.tdNode&&idx.map[state.tdNode])return idx.map[state.tdNode];
  var hot=(item.hotspots||[]).filter(function(id){return idx.map[id]})[0];
  return hot?idx.map[hot]:item.root;
}
function tdPropsHtml(node){
  /* Top-level constructor properties only (same parsing as the live panel):
     nested children's props must not leak into this widget's list. */
  var props=[];
  try{
    var lines=String(node.code||"").split("\n"),depth=0;
    var STRUCT=["child","children","builder","body","appBar","bottomNavigationBar","home","slivers","tabs","delegate"];
    for(var i=0;i<lines.length;i++){
      var line=lines[i];
      if(depth===1){
        var m=line.match(/^\s*(\w+)\s*:\s*(.+?),?\s*$/);
        if(m&&STRUCT.indexOf(m[1])===-1)
          props.push({name:m[1],value:m[2].replace(/,$/,"").trim()});
      }
      var j=0,inStr=null;
      while(j<line.length){
        var c=line.charAt(j);
        if(inStr){
          if(c==="\\"){j+=2;continue}
          if(c===inStr)inStr=null;
          j++;continue;
        }
        if(c==="'"||c==='"'){inStr=c;j++;continue}
        if(c==="/"&&line.charAt(j+1)==="/")break;
        if(c==="("||c==="["||c==="{")depth++;
        else if(c===")"||c==="]"||c==="}")depth--;
        j++;
      }
    }
  }catch(e){}
  props=props.slice(0,8);
  if(!props.length)return "";
  return '<div class="td-props">'+props.map(function(p){
    var d=(window.FF_TD&&FF_TD.TD_PROP_DESCS[node.name+"."+p.name])||
      (window.FF_TD&&FF_TD.TD_PROP_DESCS[p.name])||tdPropFallback(p.name);
    var v=esc(p.value).replace(/([(\[{,.:)\]}])/g,"$1<wbr>");
    return '<div class="td-prop"><span class="td-prop-name"><b>'+
     esc(p.name)+'</b>: <span class="td-val">'+v+"</span></span>"+
     (d?'<span class="td-prop-desc">'+esc(d)+"</span>":"")+"</div>";
  }).join("")+"</div>";
}
/* Property ki asaan line jab data me na ho: aam naam pehle, phir
   camelCase tod kar seedhi baat. Beginner ko koi shabd bina samjhaaye
   nahi chhodna. */
var TD_PROP_FALLBACK={
 controller:"The remote control to read and change the text typed in this box.",
 keyboardType:"Which keyboard opens on the phone — number, email or normal.",
 obscureText:"Hides the password characters so nobody can read them.",
 textInputAction:"What the keyboard's bottom button does — Next, Done or Search.",
 onChanged:"This code runs on every character typed.",
 onSubmitted:"This code runs when Enter or Done is pressed.",
 validator:"Catches mistakes before the form is sent, like an empty email.",
 autovalidateMode:"When mistakes are shown — while typing or on submit.",
 focusNode:"The control that gives or takes keyboard focus from this box.",
 maxLines:"How many lines the text can grow to.",
 minLines:"How many lines of space always stay reserved.",
 maxLength:"The most characters you can type.",
 hintText:"A light hint in the empty box, like 'Enter email'.",
 labelText:"The small name above the box that says what to type.",
 prefixIcon:"The small icon shown at the start inside the box.",
 suffixIcon:"The small icon shown at the end inside the box, like an eye.",
 border:"How the outline around the box looks.",
 filled:"Whether a light colour fills behind the box.",
 fillColor:"The colour filled behind the box.",
 contentPadding:"The empty space around the text inside the box.",
 backgroundColor:"The colour behind it.",
 foregroundColor:"The colour of the text or icon shown on top.",
 elevation:"How raised the widget looks — how deep its shadow is.",
 shape:"The widget's shape — rounded corners, square or round.",
 side:"The colour and thickness of the edge outline.",
 minimumSize:"The smallest the button can be, so a finger can tap it.",
 tapTargetSize:"How big the finger tap area is kept.",
 visualDensity:"How close together or far apart things look.",
 itemCount:"How many items the list has in total.",
 itemBuilder:"The code that says which item is built at each number.",
 gridDelegate:"How many columns the grid has and how much space sits between them.",
 crossAxisCount:"How many items fit in one row.",
 mainAxisSpacing:"The space between rows, top to bottom.",
 crossAxisSpacing:"The space between side-by-side items.",
 childAspectRatio:"The width-to-height ratio of each box.",
 scrollDirection:"Which way scrolling goes — up-down or sideways.",
 physics:"How scrolling feels when it stops — it bounces or stops straight.",
 shrinkWrap:"The list takes only as much space as its items need.",
 reverse:"The list starts from the other end, last item first.",
 slivers:"The scrolling parts, one after another.",
 delegate:"Decides the size and behaviour of the part that stays pinned on top.",
 extent:"How long or tall this part is.",
 center:"Which item sits in the middle.",
 leadingWidth:"How much width is kept for the starting part (back button).",
 toolbarHeight:"The height of the top bar.",
 bottom:"The part pinned below the bar, like a tab row.",
 flexibleSpace:"The part that spreads behind the bar, often a big image.",
 stretch:"Whether this part stretches when pulled down.",
 snap:"The bar fully opens or closes as soon as scrolling stops.",
 collapsedHeight:"How tall the bar stays when closed.",
 image:"The image that is shown.",
 imageUrl:"The address the image is loaded from on the internet.",
 placeholder:"The light space shown until the real image arrives.",
 errorWidget:"What shows in place of the image if it cannot load.",
 fit:"How the image fills the box — cropped, stretched or shown in full.",
 repeat:"Whether the image repeats or shows only once.",
 opacity:"How solid or how faint it looks.",
 duration:"How long the change takes to finish.",
 curve:"The speed of the change — fast at the start, slow at the end.",
 transform:"Rotating, scaling or shifting the widget.",
 clipBehavior:"Whether the part sticking out past the edge is cut or shown.",
 overflow:"What the sticking-out part does when space runs short.",
 softWrap:"Whether a long line breaks to the next line or stays on one line.",
 maxLinesText:"The most lines the text can take.",
 textAlign:"Which side the text sticks to — left, centre or right.",
 overflowText:"When space runs short, whether text is cut, gets dots or shrinks.",
 fontSize:"The size of the letters.",
 fontWeight:"How thick (bold) the letters are.",
 letterSpacing:"The space between letters.",
 heightText:"The line height ratio.",
 value:"The current value or state being shown.",
 groupValue:"The value currently chosen in the whole group.",
 onChangedValue:"The code that runs when the value changes.",
 activeColor:"The colour of the chosen state.",
 inactiveColor:"The colour of the unchosen state.",
 thumbColor:"The colour of the round knob.",
 trackColor:"The colour of the bar behind the knob.",
 min:"The smallest value.",
 max:"The biggest value.",
 divisions:"How many steps the slider stops at as it moves.",
 label:"The small name shown on top.",
 selected:"Whether this is chosen or not.",
 onTap:"The code that runs when tapped.",
 onLongPress:"The code that runs when pressed and held.",
 trailing:"The item shown at the end of the row, like an arrow or switch.",
 subtitle:"The small line below the name.",
 dense:"The row becomes a little thinner (less tall).",
 isThreeLine:"Whether space for three lines is kept.",
 contentPaddingTile:"The space all around inside the row.",
 tileColor:"The colour behind the row.",
 selectedTileColor:"The colour behind the chosen row.",
 heroTag:"This item's identity while moving from one screen to another.",
 tag:"The identity name of this item.",
 key:"The widget's identity, so Flutter keeps it in the right place.",
 routes:"The list of which screen opens by which name.",
 initialRoute:"Which screen shows first when the app opens.",
 theme:"The colours and style for the whole app, set in one place.",
 darkTheme:"The colours and style for dark mode.",
 themeMode:"Whether light runs, dark runs, or the phone setting decides.",
 debugShowCheckedModeBanner:"Whether the 'DEBUG' mark in the top corner is shown.",
 home:"The app's first screen.",
 body:"The big middle part of the screen.",
 appBar:"The top bar.",
 bottomNavigationBar:"The bar pinned at the bottom, often with tab buttons.",
 floatingActionButton:"The floating round button, often in the bottom corner.",
 drawer:"The menu that slides in from the side.",
 endDrawer:"The menu that slides in from the other side.",
 bottomSheet:"The sheet that comes up from the bottom.",
 backgroundColorScaffold:"The colour behind the screen.",
 resizeToAvoidBottomInset:"Whether the screen shrinks when the keyboard opens.",
 extendBody:"Whether the body stretches behind the bottom bar.",
 extendBodyBehindAppBar:"Whether the body stretches behind the top bar.",
 primary:"Whether this scrolling part is the screen's main scroll.",
 textDirection:"The reading direction — left to right or reversed.",
 locale:"The language and region setting.",
 supportedLocales:"Which languages the app can run in.",
 localizationsDelegates:"The parts that bring in the language words.",
 builder:"The code for how this part is built.",
 transitionBuilder:"How the change looks while the screen switches.",
 pageBuilder:"The code for how the new screen is built.",
 maintainState:"Whether the screen remembers its state when it goes behind.",
 fullscreenDialog:"The screen opens filling everything, with a close mark on top.",
 allowSnapshotting:"Whether the old picture is kept during the change.",
 barrierDismissible:"Whether tapping outside closes it.",
 barrierColor:"The colour that dims what is behind.",
 useSafeArea:"Whether space is left to avoid the notch and status bar.",
 isScrollControlled:"How tall the sheet is allowed to go.",
 enableDrag:"Whether the sheet can be dragged shut with a finger.",
 showDragHandle:"Whether the small grab bar on top of the sheet is shown.",
 constraints:"The size limits — at least and at most how big.",
 flex:"How much of the leftover space this part gets.",
 fitFlex:"Whether the part fills all the space or only as much as it needs.",
 direction:"Which way items are placed — across or down.",
 spacing:"The space between items.",
 runSpacing:"The space between rows.",
 wrapAlignment:"Which side items stick to inside the row.",
 textBaseline:"The letters' bottom line stays in one straight line.",
 baseline:"How far from the line it is kept.",
 baselineType:"Which line's rule applies.",
 left:"How far from the left edge.",
 right:"How far from the right edge.",
 top:"How far from the top edge.",
 bottomPos:"How far from the bottom edge.",
 widthFactor:"How many times wider than the real size.",
 heightFactor:"How many times taller than the real size.",
 alignmentFactor:"Which side the part sticks to inside its space.",
 size:"How big it will be.",
 preferBelow:"First choice: shown above or below.",
 verticalOffset:"How much it is shifted up or down.",
 marginTooltip:"How much space is left from the edges.",
 message:"The message that is shown.",
 waitDuration:"How long you wait before the hint shows.",
 showDuration:"How long the hint stays visible.",
 triggerMode:"When the hint shows — on long press or on tap.",
 enableFeedback:"Whether a tap gives a light vibration or sound.",
 splashColor:"The splash of colour that spreads on tap.",
 highlightColor:"The colour shown while pressed and held.",
 hoverColor:"The colour shown when the mouse moves over it.",
 focusColor:"The colour shown when keyboard focus arrives.",
 autofocus:"Whether focus comes here as soon as the screen opens.",
 canRequestFocus:"Whether focus can come here.",
 skipTraversal:"Whether Tab skips over this.",
 descendantsAreFocusable:"Whether the items inside can receive focus.",
 descendantsAreTraversable:"Whether Tab can reach the items inside.",
};
function tdPropFallback(name){
  if(TD_PROP_FALLBACK[name])return TD_PROP_FALLBACK[name];
  var words=name.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase();
  return "This setting decides how the "+words+" behaves.";
}
/* Tree row ki pehchan: Text '...', Icon naam, tasveer ka naam — taaki
   'Text, Text, Text' me har row alag pehchani jaye. */
function tdNodeIdentity(node){
  var code=String(node.code||"");
  var m;
  if(node.name==="Text"){
    m=code.match(/Text\(\s*'([^']{1,26})'/);if(m)return "'"+m[1]+"'";
    m=code.match(/Text\(\s*([A-Za-z_][\w.]*)/);if(m)return m[1];
    return "";
  }
  if(node.name==="Icon"||node.name==="IconButton"){
    m=code.match(/Icons\.([a-z_0-9]+)/);return m?"Icons."+m[1]:"";
  }
  if(node.name==="Image"||node.name==="CircleAvatar"){
    m=code.match(/'([\w./-]{2,30}\.(?:jpg|png|jpeg|webp))'/);
    if(m)return m[1].split("/").pop();
    m=code.match(/Text\(\s*'([^']{1,10})'/);return m?"'"+m[1]+"'":"";
  }
  if(/TextField|TextFormField|SearchBar/.test(node.name)){
    m=code.match(/hintText:\s*'([^']{1,26})'/);return m?"hint '"+m[1]+"'":"";
  }
  if(/AppBar|ListTile|ElevatedButton|OutlinedButton|TextButton|FilledButton|Tab$|Chip/.test(node.name)){
    m=code.match(/Text\(\s*'([^']{1,26})'/);return m?"'"+m[1]+"'":"";
  }
  return "";
}
/* ---------- description box: ek flat panel, tabs nahi ----------
   Demo ditto (flutterforward-teardown-description-demo.html):
   GitHub-B language — 6px corners, hairline sections, label-left
   jawab-right rows. Inside breadcrumb line NAHI hai (user ne
   hatwayi). Kram: What it does -> Why it is used here ->
   Properties -> Code -> Widget tree. Content purana hi hai. */
function tdSec(title,inner,wide,count){
  return '<section class="td-sec'+(wide?" td-sec-wide":"")+'"><h3>'+
   title+(count?'<span class="td-sec-count">'+count+"</span>":"")+
   "</h3><div>"+inner+"</div></section>";
}
function tdDescHtml(o){
  var nProps=o.propsHtml
    ?(o.propsHtml.match(/class="td-prop"/g)||[]).length:0;
  return '<div class="td-title-row"><h2>'+esc(o.plain)+"</h2>"+
   (o.widget&&o.widget!==o.plain
     ?'<span class="td-widget-chip">'+esc(o.widget)+"</span>":"")+"</div>"+
   tdSec("What it does",'<p class="td-what">'+esc(o.what)+"</p>")+
   (o.why?tdSec("Why it is used here",
     '<p class="td-why">'+esc(o.why)+"</p>"):"")+
   tdSec("Properties",o.propsHtml||
     '<p class="td-noprops">This part has no special settings \u2014 '+
     "see the full code below.</p>",false,
     nProps?nProps+(nProps===1?" setting":" settings"):"no settings")+
   tdSec("Code",'<pre class="code-block">'+
     highlightDart(o.code||"")+"</pre>",true);
}
/* Widget tree apne panel me (teen-column demo ditto): header
   "Widget tree" + zoom, flowchart chart, count + Show full
   tree. Hint line nahi hai (user: "ye to mat daalna"). Zoom buttons chart-wrap me rehte hain — desktop par CSS
   unhe header row me rakhta hai, mobile sheet me chart ke upar
   (purani jagah). Content/kram purana hi hai. */
function tdTreePanelHtml(){
  return '<aside class="td-panel td-tree-panel" aria-label="Widget tree">'+
   '<div class="td-tree-head"><h2>Widget tree</h2></div>'+
   '<div class="td-chart-wrap"><div class="td-chart" id="td-chart">'+
   tdFlowChartHtml()+"</div>"+
   '<div class="td-zoom" role="group" aria-label="Flowchart zoom">'+
   '<button type="button" id="td-zoom-out" '+
   'aria-label="Zoom out">\u2212</button>'+
   '<button type="button" id="td-zoom-reset" class="td-zoom-pct" '+
   'aria-label="Reset zoom to 100 percent">100%</button>'+
   '<button type="button" id="td-zoom-in" '+
   'aria-label="Zoom in">+</button></div></div>'+
   '<div class="td-treefoot"><p id="td-tree-count"></p>'+
   '<span class="td-treefoot-sp"></span>'+
   '<button type="button" class="td-tree-all" id="td-tree-all">'+
   "Show full tree</button></div></aside>";
}
/* Description panel + tree panel ek saath. Desktop par dono
   alag column, tablet par right side upar-neeche, mobile par
   ek hi sheet ke andar (wrapper #td-panel hai). */
function tdPanelsHtml(headHtml,o){
  return '<section class="td-panel td-desc-panel" '+
   'aria-label="Description">'+headHtml+tdDescHtml(o)+"</section>"+
   tdTreePanelHtml();
}

/* ---------- widget tree as a flowchart ----------
   Boxes upar se neeche, teer (arrow) neeche ki ore; har box apne
   upar wale box ke andar hai. Default me sirf chune hisse tak ki
   raah khuli hai, baaki branches "+N more inside" chip se band —
   bheed nahi. "Show full tree" sab khol deta hai. Box tap = woh
   hissa khulta hai (purana tree-tap behaviour); chip tap = sirf
   branch khulti/band hoti hai, selection nahi badalta. */
var _tdFlow=null; /* {sig,root,map,sel,total,expanded,opened,full} */
function tdFlowNode(id,plain,widget,comp,children){
  return {id:id,plain:plain,widget:widget,comp:comp||"",
          children:children||[],parent:null,count:0};
}
function tdFlowFinish(root,selId,sig){
  var map={},total=0;
  (function walk(n,parent){
    n.parent=parent;map[n.id]=n;total++;
    n.count=n.children.reduce(function(a,c){return a+1+walk(c,n)},0);
    return n.count;
  })(root,null);
  var expanded=new Set(),n=map[selId]||root;
  var sel=n.id;
  while(n){if(n.children.length)expanded.add(n.id);n=n.parent}
  _tdFlow={sig:sig,root:root,map:map,sel:sel,total:total,
           expanded:expanded,opened:new Set(),full:false,zoom:1,
           flowW:0,flowH:0};
  return _tdFlow;
}
function tdFlowForScreen(key,selId){
  var sig="td:"+key+":"+selId;
  if(_tdFlow&&_tdFlow.sig===sig)return _tdFlow;
  function conv(node){
    return tdFlowNode(node.id,tdPlainName(node),node.name,"",
      (node.children||[]).map(conv));
  }
  return tdFlowFinish(conv(FF_TD.TEARDOWNS[key].root),selId,sig);
}
/* WhatsApp chat ka tree (WA_TREE wala hi content, flowchart roop me) */
var WA_FLOW=["wa-scaffold","Whole screen","Scaffold","",[
 ["wa-appbar","Top bar","AppBar","appbar",[
  ["wa-row","Header row","Row","",[
   ["wa-avatar","Contact photo","CircleAvatar","avatar",[]],
   ["wa-name","Name and status","Column","name",[]]]]]],
 ["wa-body","Screen body","Column","",[
  ["wa-date","Date chip","Container","date",[]],
  ["wa-bubble-in","Incoming message","Align","bubble-in",[]],
  ["wa-bubble-out","Your message","Align","bubble-out",[]]]],
 ["wa-bottom","Bottom bar","Row","",[
  ["wa-composer","Message box","TextField","composer",[]],
  ["wa-send","Send button","FloatingActionButton","send",[]]]]]];
function tdFlowForWa(selComp){
  var sig="wa:"+selComp;
  if(_tdFlow&&_tdFlow.sig===sig)return _tdFlow;
  function conv(r){
    return tdFlowNode(r[0],r[1],r[2],r[3],(r[4]||[]).map(conv));
  }
  var root=conv(WA_FLOW),selId=root.id;
  (function find(n){
    if(n.comp===selComp)selId=n.id;
    n.children.forEach(find);
  })(root);
  return tdFlowFinish(root,selId,sig);
}
function tdFlowVisibleKids(n){
  var f=_tdFlow;
  if(!f.expanded.has(n.id))return [];
  if(f.full||f.opened.has(n.id))return n.children;
  var path=[],x=f.map[f.sel];
  while(x){path.push(x.id);x=x.parent}
  return n.children.filter(function(c){return path.indexOf(c.id)>=0});
}
function tdFlowHiddenCount(n){
  var vis=tdFlowVisibleKids(n);
  return n.children.filter(function(c){return vis.indexOf(c)<0})
    .reduce(function(a,c){return a+1+c.count},0);
}
function tdFlowIsAnc(id){
  var x=_tdFlow.map[_tdFlow.sel];
  while(x){if(x.id===id)return true;x=x.parent}
  return false;
}
var TD_FLOW_BW=188,TD_FLOW_LEVEL=136,TD_FLOW_TOP=30,TD_FLOW_BOXH=86;
/* Teen-column demo: desktop par box demo jitna chauda (228px),
   aur focused flowchart ke box chart ki poori unchai me phailte
   hain (level spacing chart height se). Full tree / mobile par
   purana fixed spacing hi rehta hai. */
function tdFlowBoxW(){return window.innerWidth>=1200?248:188}
function tdFlowChartHtml(){
  var f=_tdFlow;if(!f)return "";
  var anc=new Set(),n=f.map[f.sel];
  while(n&&n.parent){anc.add(n.parent.id);n=n.parent}
  var BW=tdFlowBoxW(),pos={};
  (function layout(node,depth,left){
    var kids=tdFlowVisibleKids(node),w;
    if(!kids.length)w=BW;
    else{
      var x=left;w=0;
      kids.forEach(function(c){var cw=layout(c,depth+1,x);x+=cw;w+=cw});
    }
    pos[node.id]={x:left+w/2,y:depth,depth:depth};
    return w;
  })(f.root,0,0);
  var totalW=0,maxDepth=0;
  Object.keys(pos).forEach(function(id){
    totalW=Math.max(totalW,pos[id].x+BW/2);
    maxDepth=Math.max(maxDepth,pos[id].depth);
  });
  var level=TD_FLOW_LEVEL,chartEl=$("#td-chart");
  if(!f.full&&maxDepth>0&&chartEl&&window.innerWidth>=761&&
     chartEl.clientHeight>0){
    level=(chartEl.clientHeight-TD_FLOW_TOP-TD_FLOW_BOXH-34)/maxDepth;
    level=Math.max(108,Math.min(200,level));
  }
  Object.keys(pos).forEach(function(id){
    pos[id].y=TD_FLOW_TOP+pos[id].depth*level;
  });
  var H=TD_FLOW_TOP+maxDepth*level+TD_FLOW_BOXH+34;
  var wires="",boxes="";
  (function walk(node){
    var p=pos[node.id],kids=tdFlowVisibleKids(node);
    if(kids.length){
      var busY=p.y+TD_FLOW_BOXH+24;
      var onPath=anc.has(node.id)||node.id===f.sel;
      kids.forEach(function(c){
        var cp=pos[c.id];
        var on=onPath&&(anc.has(c.id)||c.id===f.sel);
        var cls=on?" onpath":"";
        if(kids.length===1)
          wires+='<path class="td-wire'+cls+'" d="M'+p.x+" "+
            (p.y+TD_FLOW_BOXH)+" V"+(cp.y-7)+'"/>';
        else
          wires+='<path class="td-wire'+cls+'" d="M'+cp.x+" "+busY+
            " V"+(cp.y-7)+'"/>';
        wires+='<path class="td-ahead'+cls+'" d="M'+(cp.x-5)+" "+
          (cp.y-8)+" L"+(cp.x+5)+" "+(cp.y-8)+" L"+cp.x+" "+cp.y+' Z"/>';
      });
      if(kids.length>1){
        var first=pos[kids[0].id].x,last=pos[kids[kids.length-1].id].x;
        wires+='<path class="td-wire'+(onPath?" onpath":"")+'" d="M'+p.x+
          " "+(p.y+TD_FLOW_BOXH)+" V"+busY+" M"+first+" "+busY+
          " H"+last+'"/>';
      }
    }
    var isSel=node.id===f.sel,isAnc=anc.has(node.id);
    var has=node.children.length>0,open=f.expanded.has(node.id);
    boxes+='<div class="td-fbox'+(isSel?" on":isAnc?" anc":"")+
      (node===f.root?" root":"")+'" role="button" tabindex="0"'+
      ' data-td-box="'+esc(node.id)+'"'+
      (node.comp?' data-td-comp="'+esc(node.comp)+'"':"")+
      ' aria-label="'+esc(node.plain)+", "+esc(node.widget)+
      (isSel?", selected part":"")+'"'+
      ' style="left:'+p.x+"px;top:"+p.y+'px">';
    if(isSel)boxes+='<span class="td-here">You are here</span>';
    boxes+='<span class="td-fp">'+esc(node.plain)+"</span>"+
      '<span class="td-fw">'+esc(node.widget)+"</span>";
    if(has){
      var hid=tdFlowHiddenCount(node);
      var chip=hid>0?hid+" more inside +"
        :f.opened.has(node.id)?"\u2212 close"
        :!open?node.count+" inside +":null;
      if(chip)boxes+='<span class="td-fcount" data-td-chip="'+
        esc(node.id)+'">'+chip+"</span>";
    }
    boxes+="</div>";
    kids.forEach(walk);
  })(f.root);
  f.flowW=totalW;f.flowH=H;
  var z=f.zoom||1;
  return '<div class="td-flow-scale" style="width:'+(totalW*z)+
    "px;height:"+(H*z)+'px">'+
    '<div class="td-flow" style="width:'+totalW+"px;height:"+H+
    "px;transform:scale("+z+')">'+
    '<svg width="'+totalW+'" height="'+H+'" aria-hidden="true">'+
    wires+"</svg>"+boxes+"</div></div>";
}
function tdFlowScrollToSel(){
  var chart=$("#td-chart");if(!chart||!_tdFlow)return;
  var on=chart.querySelector(".td-fbox.on");if(!on)return;
  var z=_tdFlow.zoom||1;
  var offX=Math.max(0,(chart.clientWidth-_tdFlow.flowW*z)/2);
  chart.scrollLeft=Math.max(0,
    offX+(on.offsetLeft+on.offsetWidth/2)*z-chart.clientWidth/2);
  chart.scrollTop=Math.max(0,
    (on.offsetTop+on.offsetHeight/2)*z-chart.clientHeight/2);
}
function tdFlowPaint(keepScroll){
  var chart=$("#td-chart");if(!chart||!_tdFlow)return;
  var sl=chart.scrollLeft,st=chart.scrollTop;
  chart.innerHTML=tdFlowChartHtml();
  bindTdFlow(chart);
  var cnt=$("#td-tree-count"),btn=$("#td-tree-all");
  if(cnt){
    var pathLen=0,x=_tdFlow.map[_tdFlow.sel];
    while(x){pathLen++;x=x.parent}
    cnt.textContent=_tdFlow.full
      ?"Full tree \u00b7 all "+_tdFlow.total+" widgets open"
      :"Path to this part \u00b7 "+pathLen+" of "+_tdFlow.total+" widgets";
  }
  if(btn)btn.textContent=_tdFlow.full
    ?"Back to focused flowchart":"Show full tree";
  bindTdZoom(chart);
  tdZoomLabel();
  if(keepScroll){chart.scrollLeft=sl;chart.scrollTop=st}
  else tdFlowScrollToSel();
}

/* ---------- flowchart zoom: pinch + buttons + ctrl-wheel ----------
   Zoom transform scale se hai — box/text hamesha saaf (vector),
   kata/dhundla nahi. Drag se pan (mouse + ungli), kinare par
   sheet/panel scroll aage badhta hai taaki scroll fase nahi.
   % button = 100% reset + chune hisse par wapas. */
var TD_ZOOM_MIN=0.4,TD_ZOOM_MAX=2.5;
function tdZoomLabel(){
  var f=_tdFlow;if(!f)return;
  var z=f.zoom||1,pct=$("#td-zoom-reset"),
      zin=$("#td-zoom-in"),zout=$("#td-zoom-out");
  if(pct)pct.textContent=Math.round(z*100)+"%";
  if(zin)zin.disabled=z>=TD_ZOOM_MAX-0.001;
  if(zout)zout.disabled=z<=TD_ZOOM_MIN+0.001;
}
/* anchor: chart ke andar screen point (px) jo zoom ke baad wahi
   jagah par rahe. Na diya ho to chart ka centre. */
function tdZoomApply(z,anchorX,anchorY){
  var f=_tdFlow,chart=$("#td-chart");
  if(!f||!chart)return;
  z=Math.max(TD_ZOOM_MIN,Math.min(TD_ZOOM_MAX,z));
  var old=f.zoom||1;
  if(Math.abs(z-old)<0.0005){tdZoomLabel();return}
  if(anchorX==null){anchorX=chart.clientWidth/2;anchorY=chart.clientHeight/2}
  var offOld=Math.max(0,(chart.clientWidth-f.flowW*old)/2);
  var cx=(chart.scrollLeft+anchorX-offOld)/old;
  var cy=(chart.scrollTop+anchorY)/old;
  f.zoom=z;
  var scale=chart.querySelector(".td-flow-scale"),
      flow=chart.querySelector(".td-flow");
  if(scale){scale.style.width=(f.flowW*z)+"px";
            scale.style.height=(f.flowH*z)+"px"}
  if(flow)flow.style.transform="scale("+z+")";
  var offNew=Math.max(0,(chart.clientWidth-f.flowW*z)/2);
  chart.scrollLeft=Math.max(0,offNew+cx*z-anchorX);
  chart.scrollTop=Math.max(0,cy*z-anchorY);
  tdZoomLabel();
}
function bindTdZoom(chart){
  var zin=$("#td-zoom-in"),zout=$("#td-zoom-out"),pct=$("#td-zoom-reset");
  if(zin)zin.onclick=function(){tdZoomApply((_tdFlow.zoom||1)*1.25)};
  if(zout)zout.onclick=function(){tdZoomApply((_tdFlow.zoom||1)/1.25)};
  if(pct)pct.onclick=function(){tdZoomApply(1);tdFlowScrollToSel()};
  if(chart.dataset.zoomBound)return;
  chart.dataset.zoomBound="1";
  chart.addEventListener("wheel",function(e){
    /* Chart ke andar mouse scroll = seedha zoom, Ctrl bina
       (user: "widget tree wale part me mouse se scroll krne se
       zoom control ho"). Chart ke bahar normal page/panel
       scroll waisa hi hai, isliye user fasta nahi. Trackpad
       pinch bhi ctrl+wheel bhejta hai — wahi raasta. */
    e.preventDefault();
    var dy=e.deltaY*(e.deltaMode===1?33:e.deltaMode===2?400:1);
    var r=chart.getBoundingClientRect();
    tdZoomApply((_tdFlow.zoom||1)*Math.exp(-dy*0.0015),
      e.clientX-r.left,e.clientY-r.top);
  },{passive:false});
  var pts=new Map(),drag=null,pinch=null,moved=false;
  chart.addEventListener("pointerdown",function(e){
    if(e.pointerType==="mouse"&&e.button!==0)return;
    pts.set(e.pointerId,{x:e.clientX,y:e.clientY,type:e.pointerType});
    try{(e.target||chart).setPointerCapture(e.pointerId)}catch(err){} /* capture target par: box/chip click chart par na jaye */
    if(pts.size===1){
      drag={x:e.clientX,y:e.clientY,type:e.pointerType};
      moved=false;
    }else if(pts.size===2){
      var a=Array.from(pts.values());
      var r=chart.getBoundingClientRect();
      pinch={d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),
             z:_tdFlow.zoom||1,
             mx:(a[0].x+a[1].x)/2-r.left,my:(a[0].y+a[1].y)/2-r.top};
      drag=null;moved=true; /* pinch ke baad click na chale */
    }
    chart.classList.add("td-dragging");
  });
  chart.addEventListener("pointermove",function(e){
    if(!pts.has(e.pointerId))return;
    pts.set(e.pointerId,{x:e.clientX,y:e.clientY,type:e.pointerType});
    if(pinch&&pts.size>=2){
      var a=Array.from(pts.values());
      var d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);
      if(pinch.d>0)tdZoomApply(pinch.z*d/pinch.d,pinch.mx,pinch.my);
      return;
    }
    if(!drag)return;
    var dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(Math.abs(dx)+Math.abs(dy)>2){
      if(Math.hypot(e.clientX-(drag.sx==null?drag.x:drag.sx),
                    e.clientY-(drag.sy==null?drag.y:drag.sy))>6)
        moved=true;
      var before=chart.scrollTop;
      chart.scrollLeft-=dx;chart.scrollTop-=dy;
      /* chart kinare par hai to sheet/panel scroll aage badhe
         (sirf ungli/pen — mouse drag sirf chart ghumaye) */
      if(drag.type!=="mouse"){
        var rem=(-dy)-(chart.scrollTop-before);
        if(rem){
          var panel=chart.closest
            ?chart.closest(".td-sheet-wrap,.td-panel"):null;
          if(panel)panel.scrollTop+=rem;
        }
      }
      if(drag.sx==null){drag.sx=drag.x;drag.sy=drag.y}
      drag.x=e.clientX;drag.y=e.clientY;
    }
  });
  function endPt(e){
    pts.delete(e.pointerId);
    if(pts.size<2)pinch=null;
    if(pts.size===0){drag=null;chart.classList.remove("td-dragging")}
    else if(pts.size===1){
      var a=Array.from(pts.values())[0];
      drag={x:a.x,y:a.y,sx:a.x,sy:a.y,type:a.type};
    }
  }
  chart.addEventListener("pointerup",endPt);
  chart.addEventListener("pointercancel",endPt);
  /* drag/pinch ke baad box click na khule */
  chart.addEventListener("click",function(e){
    if(moved){moved=false;e.preventDefault();e.stopPropagation()}
  },true);
  chart.addEventListener("dblclick",function(e){
    if(e.target.closest&&e.target.closest(".td-fbox"))return;
    var r=chart.getBoundingClientRect();
    tdZoomApply((_tdFlow.zoom||1)>1.05?1:1.6,
      e.clientX-r.left,e.clientY-r.top);
  });
}
function tdFlowToggle(id){
  var f=_tdFlow;if(!f||!f.map[id])return;
  if(f.opened.has(id)){
    f.opened.delete(id);
    if(id!==f.sel&&!tdFlowIsAnc(id))f.expanded.delete(id);
  }else{f.opened.add(id);f.expanded.add(id)}
  tdFlowPaint(true);
}
function bindTdFlow(root){
  Array.prototype.forEach.call(root.querySelectorAll("[data-td-chip]"),
    function(c){
      c.onclick=function(e){
        e.stopPropagation();tdFlowToggle(c.getAttribute("data-td-chip"));
      };
    });
  Array.prototype.forEach.call(root.querySelectorAll("[data-td-box]"),
    function(b){
      function go(){
        var comp=b.getAttribute("data-td-comp");
        if(comp){
          if(comp===state.tdSelected)return;
          state.tdSelected=comp;
          state.tdInstance=comp==="bubble-in"?"in1":
            comp==="bubble-out"?"out1":"";
          _tdSheetWasOpen=!!state.tdSheet;
          state.tdSheet=true;_tdPanelNext=true;
          render();tdScrollSelectedIntoView();return;
        }
        var id=b.getAttribute("data-td-box");
        if(_tdFlow&&_tdFlow.sig.indexOf("wa:")===0){tdFlowToggle(id);return}
        if(id!==state.tdNode)tdSelectNode(id);
      }
      b.onclick=function(e){
        if(e.target.closest&&e.target.closest("[data-td-chip]"))return;
        go();
      };
      b.onkeydown=function(e){
        if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}
      };
    });
  var all=$("#td-tree-all");
  if(all)all.onclick=function(){
    var f=_tdFlow;if(!f)return;
    if(f.full){
      var sig=f.sig,z=f.zoom||1;_tdFlow=null;
      if(sig.indexOf("wa:")===0)tdFlowForWa(state.tdSelected);
      else tdFlowForScreen(state.tdScreen,state.tdNode||f.sel);
      if(_tdFlow)_tdFlow.zoom=z;
    }else{
      f.full=true;
      f.expanded=new Set(Object.keys(f.map).filter(function(id){
        return f.map[id].children.length}));
    }
    tdFlowPaint(false);
  };
}

/* Part navigation: Previous / Next inspectable parts ke beech chalte
   hain, panel head me "Part x of y" dikhta hai. Part 1 par Previous
   band, aakhri par Next band — gol-gol nahi ghoomta. */
function tdPartInfo(){
  if(state.tdApp==="WhatsApp"&&state.tdScreen==="whatsapp"){
    var keys=Object.keys(WA_COMPONENTS);
    return {parts:keys,idx:Math.max(0,keys.indexOf(state.tdSelected))};
  }
  if(!window.FF_TD||!FF_TD.TEARDOWNS[state.tdScreen])return null;
  var item=FF_TD.TEARDOWNS[state.tdScreen];
  var idx=FF_TD.tdIndex(item);
  var parts=(item.hotspots||[]).filter(function(id){return idx.map[id]});
  if(!parts.length)return null;
  var cur=parts.indexOf(tdLiveNode(state.tdScreen).id);
  return {parts:parts,idx:cur<0?0:cur};
}
function tdPartHeadHtml(){
  var info=tdPartInfo();
  var count=info?'<span class="td-part-count">Part '+(info.idx+1)+
    " of "+info.parts.length+"</span>":"";
  var prevOff=!info||info.idx<=0, nextOff=!info||info.idx>=info.parts.length-1;
  return '<div class="td-panel-head">'+count+
   '<button type="button" class="td-prev-part" id="td-prev-part" '+
   (prevOff?"disabled ":"")+'aria-label="Previous part">\u2190 Previous</button>'+
   '<button type="button" class="td-next-part" id="td-next-part" '+
   (nextOff?"disabled ":"")+'aria-label="Next part">Next part \u2192</button>'+
   '<button type="button" class="td-close" id="td-close" aria-label="Close panel">✕</button></div>';
}
function tdPanelHtml(app,key){
  var node=tdLiveNode(key);
  tdFlowForScreen(key,node.id);
  return tdPanelsHtml(tdPartHeadHtml(),{
    plain:tdPlainName(node),widget:node.name,
    what:node.what||"",why:node.why||"",
    propsHtml:tdPropsHtml(node),code:node.code||""});
}
function viewTeardown(app){
  if(!TD_SCREENS[app])return '<div class="page-head"><h1>Teardown not found</h1></div>'+
    '<a class="btn btn-quiet" href="#/teardowns">All teardowns</a>';
  var screens=TD_SCREENS[app];
  if(state.tdApp!==app){
    state.tdApp=app;state.tdScreen=screens[0][0];state.tdNode=null;state.tdSheet=false;
    state.tdSelected="appbar";state.tdInstance="";
    if(window.FF_TD){FF_TD.setGallery(false);FF_TD.setNetflixTab("episodes")}
  }
  if(!screens.some(function(s){return s[0]===state.tdScreen}))
    state.tdScreen=screens[0][0];
  var key=state.tdScreen;
  var meta=screens.filter(function(s){return s[0]===key})[0];
  var head='<div class="td-slimbar"><a class="back-link td-back" href="#/teardowns" aria-label="Back to all teardowns" title="All teardowns"><span aria-hidden="true">←</span><span class="td-back-label">All teardowns</span></a>'+
   '<div class="p-headrow"><h1>'+esc(app)+' teardown</h1>'+
   '<span class="pill">'+esc(TD_CATEGORIES[app]||"App")+"</span>"+
   (screens.length<2?'<span class="pill neutral">'+esc(meta[1])+"</span>":"")+
   '<div class="p-head-actions"><span class="td-hint" style="margin:0">'+
   "Tap any part of the phone</span></div></div>"+tdScreenTabs(app)+"</div>";
  if(app==="WhatsApp"&&key==="whatsapp"){
    var c=WA_COMPONENTS[state.tdSelected];
    tdFlowForWa(state.tdSelected);
    return '<div class="p-wrap td-detail">'+head+
     '<div class="td-cols"><div class="phone-wrap">'+waPhone()+tdMobileHintHtml()+"</div>"+
     '<div class="td-sheet-veil'+(state.tdSheet?" show":"")+'" id="td-sheet-veil" aria-hidden="true"></div>'+
     '<div class="td-sheet-wrap'+(state.tdSheet?" sheet-open":"")+
     '" id="td-panel">'+
     tdPanelsHtml(tdPartHeadHtml(),{
       plain:c.title,widget:c.widget,
       what:c.what,why:c.why,
       propsHtml:tdPropsHtml({name:c.widget.split(" ")[0],code:c.code}),
       code:c.code})+
     "</div></div></div>";
  }
  if(!window.FF_TD){
    return '<div class="p-wrap td-detail">'+head+
     '<div class="gate" id="td-loading"><span class="load-note">'+
     '<span class="load-dot"></span>Loading the '+esc(app)+" "+esc(meta[1])+
     " screen…</span></div></div>";
  }
  return '<div class="p-wrap td-detail">'+head+
   '<div class="td-cols"><div class="phone-wrap">'+
   '<div class="phone td-live-phone"><div class="phone-screen td-live" id="td-live-screen">'+
   FF_TD.tdPhone(key)+"</div></div>"+tdMobileHintHtml()+"</div>"+
   '<div class="td-sheet-veil'+(state.tdSheet?" show":"")+'" id="td-sheet-veil" aria-hidden="true"></div>'+
   '<div class="td-sheet-wrap'+(state.tdSheet?" sheet-open":"")+
   '" id="td-panel">'+
   tdPanelHtml(app,key)+"</div></div></div>";
}
function tdMobileHintHtml(){
  return '<p class="td-mobile-hint"><span class="td-hint-dot" aria-hidden="true"></span>'+
   "Tap any part to explore it</p>";
}
/* ===== Selection design B (user-picked from demo): callout pill =====
   Saada naam + widget naam ek kaale pill me hisse ke just upar
   (upar wale hisse ke liye neeche), dotted line exact jagah par.
   Pill/frame screen ke overlay me hain — hisse ke andar nahi, isliye
   kinare par bhi naam pura dikhta hai, kata nahi. Tokens demo ke
   ditto: pill #1f2328 radius 999, hari dot, dotted hari line. */
var TD_PLAIN={
 Scaffold:"Whole screen",MaterialApp:"Whole app",AppBar:"Top bar",
 SliverAppBar:"Top bar",BottomNavigationBar:"Bottom bar",
 NavigationBar:"Bottom bar",BottomAppBar:"Bottom bar",
 CircleAvatar:"Round photo",Image:"Photo",Card:"Info card",
 Container:"Box",Row:"Items in a row",Column:"Items stacked",
 ListView:"Scrolling list",SliverList:"Scrolling list",
 GridView:"Grid of items",SliverGrid:"Grid of items",
 ListTile:"List row",SwitchListTile:"Setting row",
 CheckboxListTile:"Setting row",Chip:"Chip label",FilterChip:"Filter chip",
 Tab:"Tab",TabBar:"Tabs row",TabBarView:"Tab pages",Stack:"Layers",
 Align:"Alignment",Center:"Centred box",Expanded:"Fills space",
 Flexible:"Flexible space",Padding:"Space around",SizedBox:"Fixed gap",
 Spacer:"Empty gap",AspectRatio:"Fixed shape",ClipRRect:"Rounded clip",
 FittedBox:"Fits content",SafeArea:"Safe area",Positioned:"Placed layer",
 Wrap:"Wrapping row",Switch:"On/off switch",Checkbox:"Tick box",
 Radio:"Choice circle",Slider:"Slider bar",Drawer:"Side menu",
 AlertDialog:"Popup dialog",SnackBar:"Bottom message",
 SnackBarAction:"Message action",BottomSheet:"Sheet from bottom",
 Hero:"Hero photo",Badge:"Count badge",Divider:"Divider line",
 Form:"Form",Stepper:"Steps",Step:"One step",DropdownButton:"Dropdown",
 PopupMenuButton:"Menu button",GestureDetector:"Tappable area",
 InkWell:"Tappable area",Dismissible:"Swipe row",
 ReorderableListView:"Drag list",PageView:"Swipe pages",
 CustomScrollView:"Scrolling area",SingleChildScrollView:"Scrolling area",
 SliverToBoxAdapter:"Scroll section",SliverPersistentHeader:"Sticky bar",
 AnimatedOpacity:"Fading part",AnimatedContainer:"Animated box",
 AnimatedSwitcher:"Switching part",RefreshIndicator:"Pull to refresh",
 LinearProgressIndicator:"Progress bar",Tooltip:"Hint bubble",
 Theme:"Theme",LayoutBuilder:"Size-aware part",RichText:"Styled text",
 SegmentedButton:"Segment choices",SegmentedButtonSegment:"One segment",
 InputDecoration:"Field styling",FloatingActionButton:"Round button",
 Text:"Text",Icon:"Icon",IconButton:"Icon button"};
var TD_ICON_PLAIN={arrow_back:"Back",chevron_right:"Open",chevron_left:"Back",
 more_vert:"More",more_horiz:"More",drag_handle:"Drag",close:"Close",
 send:"Send",circle:"Dot",menu:"Menu",favorite:"Heart",favorite_border:"Heart",
 home:"Home",person:"Account",person_outline:"Account",
 person_outlined:"Account",person_add:"Add person",history:"History",
 star:"Star",star_border:"Star",north_west:"Top picks",add_box:"Add",
 language:"Language",pause:"Pause",share:"Share",download:"Download",
 chat_bubble:"Chat",music_note:"Music",location_on:"Location",
 shopping_bag:"Bag",shopping_cart:"Cart",lock:"Lock",notifications:"Bell",
 dark_mode:"Dark mode",help:"Help",info:"Info",mail:"Mail",
 visibility:"Show",visibility_off:"Hide",play_circle_fill:"Play",
 play_arrow:"Play",cast:"Cast",settings:"Settings",speaker:"Speaker",
 mic:"Mic",camera_alt:"Camera",keyboard_arrow_down:"Expand",
 attach_file:"Attach",shuffle:"Shuffle",skip_next:"Next",
 skip_previous:"Previous",videocam:"Video",call:"Call",
 smart_display:"Video",storage:"Storage",accessibility:"Access",
 verified:"Verified",archive:"Archive",check_box:"Tick",brush:"Brush",
 image:"Photo",add:"Add",sort:"Sort",repeat:"Repeat",queue_music:"Queue",
 fullscreen:"Full screen",thumb_up:"Like",thumb_down:"Dislike",
 bookmark:"Save",text_fields:"Text size",all_inbox:"Inbox",inbox:"Inbox",
 drafts:"Drafts",search:"Search",emoji_emotions:"Emoji",check:"Tick",
 edit:"Edit",delete:"Delete",phone:"Phone",email:"Mail",
 account_circle:"Account",arrow_forward:"Forward",done_all:"Ticks",
 check_circle:"Done",library_music:"Library",album:"Album",
 explore:"Explore",subscriptions:"Subscriptions",video_library:"Videos",
 photo_library:"Photos",grid_view:"Grid",trending_up:"Trending",
 whatshot:"Trending",comment:"Comment",home_outlined:"Home"};
function tdShortPlain(s,max){
  s=String(s||"").replace(/\s+/g," ").trim();
  max=max||22;
  if(s.length<=max)return s;
  var cut=s.slice(0,max-1),sp=cut.lastIndexOf(" ");
  return (sp>8?cut.slice(0,sp):cut)+"…";
}
function tdPlainName(node){
  var name=node.name,code=String(node.code||""),m;
  if(name==="Text"){
    m=code.match(/Text\(\s*'([^']{1,60})'/);
    return m?tdShortPlain(m[1]):"Text";
  }
  if(name==="Icon"||name==="IconButton"){
    m=code.match(/Icons\.([a-z_0-9]+)/);
    if(m){
      var key=m[1].replace(/_(outlined|outline)$/,"");
      var word=TD_ICON_PLAIN[m[1]]||TD_ICON_PLAIN[key]||
        key.split("_")[0].replace(/^./,function(c){return c.toUpperCase()});
      return word+" icon";
    }
    return "Icon";
  }
  if(/^(ElevatedButton|OutlinedButton|TextButton|FilledButton)$/.test(name)){
    m=code.match(/Text\(\s*'([^']{1,30})'/);
    return (m&&m[1].length<=14)?m[1]+" button":"Button";
  }
  if(name==="BottomNavigationBarItem"||name==="NavigationDestination"){
    m=code.match(/label:\s*'([^']{1,24})'/)||
      code.match(/Text\(\s*'([^']{1,24})'/);
    if(m)return name==="NavigationDestination"?m[1]:m[1]+" tab";
    return "Tab";
  }
  if(name==="Chip"||name==="FilterChip"||name==="Tab"||
     name==="SegmentedButtonSegment"){
    m=code.match(/Text\(\s*'([^']{1,30})'/)||
      code.match(/label:\s*'([^']{1,30})'/);
    return m?tdShortPlain(m[1],18):(TD_PLAIN[name]||name);
  }
  if(name==="ListTile"||name==="SwitchListTile"||name==="CheckboxListTile"){
    m=code.match(/title:\s*(?:const\s*)?Text\(\s*'([^']{1,40})'/);
    return m?tdShortPlain(m[1],18):TD_PLAIN[name];
  }
  if(/TextField|TextFormField|SearchBar/.test(name)){
    m=code.match(/hintText:\s*'([^']{1,60})'/);
    if(m&&/search/i.test(m[1]))return "Search box";
    return m?tdShortPlain(m[1],16):"Typing box";
  }
  return TD_PLAIN[name]||name.replace(/([a-z0-9])([A-Z])/g,"$1 $2");
}
var _tdCalloutLast=null,_tdCalloutKey="";
function tdCalloutScreen(){
  return $("#td-live-screen")||
    document.querySelector(".td-detail .phone-screen");
}
function tdCalloutOverlay(scr){
  var ov=scr.querySelector(":scope > .td-callout-overlay");
  if(ov)return ov;
  ov=document.createElement("div");
  ov.className="td-callout-overlay";ov.setAttribute("aria-hidden","true");
  ov.innerHTML='<div class="td-dim" data-dim="t"></div>'+
   '<div class="td-dim" data-dim="b"></div>'+
   '<div class="td-dim" data-dim="l"></div>'+
   '<div class="td-dim" data-dim="r"></div>'+
   '<svg class="td-leader"><line class="td-leader-line" '+
   'stroke-dasharray="1 5" stroke-linecap="round"/>'+
   '<circle class="td-leader-dot" r="4.5"/></svg>'+
   '<div class="td-frame"></div>'+
   '<div class="td-callout"><span class="td-cdot"></span>'+
   '<span class="td-cplain"></span>'+
   '<span class="td-cwidget"></span></div>';
  scr.appendChild(ov);
  return ov;
}
/* Chune hisse par B callout paint karo. animate=false par seedha
   jagah par (pehli baar, scroll, resize); warna demo jaisa .22s slide. */
function tdPaintCallout(animate){
  var scr=tdCalloutScreen();
  if(!scr)return;
  var el=null,plain="",widget="";
  if(scr.id==="td-live-screen"){
    if(!window.FF_TD)return;
    var node=tdLiveNode(state.tdScreen);
    var els=scr.querySelectorAll('[data-node="'+node.id+'"]');
    for(var i=0;i<els.length;i++){
      var r0=els[i].getBoundingClientRect();
      if(r0.width>0&&r0.height>0){el=els[i];break}
    }
    if(!el&&els.length)el=els[0];
    plain=tdPlainName(node);widget=node.name;
  }else{
    el=scr.querySelector("[data-td-inner].selected")||
       scr.querySelector(".td-tap.selected");
    var c=WA_COMPONENTS[state.tdSelected];
    if(!c)return;
    plain=c.title;widget=c.widget.split(" ")[0];
  }
  if(!el){
    /* Tree-only node (MaterialApp jaisa) phone me dikhta nahi —
       purana pill stale mat chhodo, chhupa do. */
    var old=scr.querySelector(":scope > .td-callout-overlay");
    if(old){old.classList.remove("has-sel");
      old.querySelectorAll(".show").forEach(function(x){
        x.classList.remove("show")})}
    return;
  }
  var ov=tdCalloutOverlay(scr);
  /* Chuna hissa phone ke andar scroll ke neeche ho (tree/hotspot se
     chuna gaya ho) to use phone ke andar dikhne wali jagah par lao.
     User ke apne inner-scroll par (animate=false) ladai nahi. */
  if(animate!==false){
    var sr0=scr.getBoundingClientRect();
    var sc0=scr.offsetWidth?sr0.width/scr.offsetWidth:1;
    if(!sc0)sc0=1;
    var anc=el.parentElement;
    while(anc&&anc!==scr){
      if(anc.scrollHeight>anc.clientHeight+4){
        var er0=el.getBoundingClientRect();
        if(er0.top<sr0.top+8)
          anc.scrollTop-=(sr0.top+8-er0.top)/sc0;
        else if(er0.bottom>sr0.bottom-8&&er0.height<sr0.height-16)
          anc.scrollTop+=(er0.bottom-(sr0.bottom-8))/sc0;
      }
      anc=anc.parentElement;
    }
  }
  var sr=scr.getBoundingClientRect(),er=el.getBoundingClientRect();
  var scale=scr.offsetWidth?sr.width/scr.offsetWidth:1;
  if(!scale)scale=1;
  var sw=scr.offsetWidth,sh=scr.offsetHeight;
  var box={x:(er.left-sr.left)/scale,y:(er.top-sr.top)/scale,
           w:er.width/scale,h:er.height/scale};
  /* Poori screen wala hissa (Scaffold): frame kinare ke just andar. */
  if(box.w>=sw-2&&box.h>=sh-2)box={x:5,y:5,w:sw-10,h:sh-10};
  /* Frame screen kinare se chipka nahi: 3px andar clamp. */
  var fx=Math.max(box.x,3),fy=Math.max(box.y,3);
  box={x:fx,y:fy,w:Math.max(4,Math.min(box.w-(fx-box.x),sw-3-fx)),
       h:Math.max(4,Math.min(box.h-(fy-box.y),sh-3-fy))};
  /* Screen se bada/kinare se bahar hissa: frame screen ke andar kata
     hua dikhe, pill hamesha andar (neeche clamp). */
  if(box.x>sw-7)box.x=sw-7;
  if(box.y>sh-7)box.y=sh-7;
  box.w=Math.min(box.w,sw-3-box.x);box.h=Math.min(box.h,sh-3-box.y);
  var frame=ov.querySelector(".td-frame"),
      callout=ov.querySelector(".td-callout"),
      leader=ov.querySelector(".td-leader"),
      line=ov.querySelector(".td-leader-line"),
      dot=ov.querySelector(".td-leader-dot");
  ov.querySelector(".td-cplain").textContent=plain;
  ov.querySelector(".td-cwidget").textContent="· "+widget;
  callout.classList.remove("td-callout-compact");
  callout.classList.add("show");
  /* Naam kabhi kata nahi: pill chauda ho to thoda compact, phir bhi pura. */
  if(callout.offsetWidth>sw-16)callout.classList.add("td-callout-compact");
  var cw=callout.offsetWidth,ch=callout.offsetHeight,M=8,GAP=16;
  var below=box.y-ch-GAP<M;
  var cy=below?Math.min(box.y+box.h+GAP,sh-ch-M):box.y-ch-GAP;
  if(box.h>sh*0.8){below=false;cy=40}
  cy=Math.min(Math.max(cy,M),Math.max(M,sh-ch-M));
  var cx=Math.min(Math.max(box.x+box.w/2-cw/2,M),Math.max(M,sw-cw-M));
  var key=state.tdApp+"/"+state.tdScreen+"/"+sw+"x"+sh;
  var from=(animate!==false&&_tdCalloutLast&&_tdCalloutKey===key)?
    _tdCalloutLast:null;
  function place(b,px,py){
    frame.style.left=b.x+"px";frame.style.top=b.y+"px";
    frame.style.width=b.w+"px";frame.style.height=b.h+"px";
    callout.style.left=px+"px";callout.style.top=py+"px";
    ov.querySelectorAll(".td-dim").forEach(function(d){
      var s=d.dataset.dim,st=d.style;
      if(s==="t"){st.left="0px";st.top="0px";st.width=sw+"px";
        st.height=Math.max(b.y,0)+"px"}
      else if(s==="b"){st.left="0px";st.top=(b.y+b.h)+"px";
        st.width=sw+"px";st.height=Math.max(sh-b.y-b.h,0)+"px"}
      else if(s==="l"){st.left="0px";st.top=b.y+"px";
        st.width=Math.max(b.x,0)+"px";st.height=b.h+"px"}
      else{st.left=(b.x+b.w)+"px";st.top=b.y+"px";
        st.width=Math.max(sw-b.x-b.w,0)+"px";st.height=b.h+"px"}
    });
  }
  if(from&&(Math.abs(from.box.x-box.x)>1||Math.abs(from.box.y-box.y)>1||
      Math.abs(from.box.w-box.w)>1||Math.abs(from.box.h-box.h)>1)){
    ov.classList.add("td-no-anim");
    place(from.box,from.cx,from.cy);
    void ov.offsetWidth;
    ov.classList.remove("td-no-anim");
  }else if(!from){
    ov.classList.add("td-no-anim");
    place(box,cx,cy);
    void ov.offsetWidth;
    ov.classList.remove("td-no-anim");
  }
  place(box,cx,cy);
  frame.classList.add("show");
  ov.classList.add("has-sel");
  leader.setAttribute("viewBox","0 0 "+sw+" "+sh);
  var ax=Math.min(Math.max(box.x+box.w/2,14),sw-14);
  var ay=below?Math.min(box.y+box.h,sh-4):Math.max(box.y,4);
  if(box.h>sh*0.8)ay=box.y;
  line.setAttribute("x1",Math.min(Math.max(ax,cx+16),cx+cw-16));
  line.setAttribute("y1",below?cy:cy+ch);
  line.setAttribute("x2",ax);line.setAttribute("y2",ay);
  dot.setAttribute("cx",ax);dot.setAttribute("cy",ay);
  leader.classList.add("show");
  _tdCalloutLast={box:box,cx:cx,cy:cy};
  _tdCalloutKey=key;
}
/* Chhota hissa aasani se chune: tap ke 12px ke andar koi chhota
   (<=64px) hissa ho aur woh tap wale hisse ke andar ho, to wahi
   chuna jata hai — demo wala tap tolerance. */
function tdNearSmall(scr,clientX,clientY,clickedEl,selector){
  var sr=scr.getBoundingClientRect();
  var scale=scr.offsetWidth?sr.width/scr.offsetWidth:1;
  if(!scale)scale=1;
  var x=(clientX-sr.left)/scale,y=(clientY-sr.top)/scale;
  var best=null,bestDist=Infinity;
  Array.prototype.forEach.call(scr.querySelectorAll(selector),function(el){
    if(el===clickedEl)return;
    if(clickedEl&&!clickedEl.contains(el))return;
    var r=el.getBoundingClientRect();
    var bx=(r.left-sr.left)/scale,by=(r.top-sr.top)/scale,
        bw=r.width/scale,bh=r.height/scale;
    if(bw<=0||bh<=0||bw>64||bh>64)return;
    if(x>=bx&&x<=bx+bw&&y>=by&&y<=by+bh)return;
    var dx=Math.max(bx-x,0,x-(bx+bw)),dy=Math.max(by-y,0,y-(by+bh));
    var d=Math.hypot(dx,dy);
    if(d<=12&&d<bestDist){bestDist=d;best=el}
  });
  return best;
}
var _tdCalloutResizeBound=false;
function tdBindCalloutRepaint(scr){
  if(scr&&!scr.dataset.tdCalloutBound){
    scr.dataset.tdCalloutBound="1";
    scr.addEventListener("scroll",function(){
      tdPaintCallout(false);
    },{capture:true,passive:true});
  }
  if(!_tdCalloutResizeBound){
    _tdCalloutResizeBound=true;
    var t;
    window.addEventListener("resize",function(){
      clearTimeout(t);
      t=setTimeout(function(){
        if(document.querySelector(".td-detail")){
          tdPaintCallout(false);
          if($("#td-chart"))tdFlowPaint(true);
        }
      },60);
    });
  }
}
function tdApplyOutline(){
  var scr=$("#td-live-screen");if(!scr||!window.FF_TD)return;
  var node=tdLiveNode(state.tdScreen);
  Array.prototype.forEach.call(scr.querySelectorAll(".td-sel-tag"),function(el){
    el.remove()});
  Array.prototype.forEach.call(scr.querySelectorAll(".td-selected"),function(el){
    el.classList.remove("td-selected")});
  var els=scr.querySelectorAll('[data-node="'+node.id+'"]');
  Array.prototype.forEach.call(els,function(el){
    el.classList.add("td-selected")});
  tdBindCalloutRepaint(scr);
  tdPaintCallout();
}
/* Mobile sheet aadhi unchai par rukti hai; chuna hissa uske upar
   dikhta rahe, isliye page ko utna khiskaya jata hai. */
function tdScrollSelectedIntoView(){
  if(window.innerWidth>860||!state.tdSheet)return;
  setTimeout(function(){
    var el=document.querySelector(".td-live .td-selected,.td-tap.selected,"+
      "[data-td-inner].selected");
    var panel=$("#td-panel");
    if(!el||!panel)return;
    /* Frame + callout pill dono sheet ke upar dikhne chahiye. */
    var r=el.getBoundingClientRect(),top=r.top,bottom=r.bottom;
    var frame=document.querySelector(".td-callout-overlay .td-frame"),
        pill=document.querySelector(".td-callout-overlay .td-callout");
    if(frame){var fr=frame.getBoundingClientRect();
      top=Math.min(top,fr.top);bottom=Math.max(bottom,fr.bottom)}
    if(pill){var pr=pill.getBoundingClientRect();
      top=Math.min(top,pr.top);bottom=Math.max(bottom,pr.bottom)}
    var sheetTop=panel.getBoundingClientRect().top;
    var want=Math.max(70,(sheetTop-(bottom-top))/2);
    if(top<64||bottom>sheetTop-8)
      window.scrollBy({top:top-want,behavior:reducedMotion()?"auto":"smooth"});
  },320);
}
function tdRefreshPanel(){
  var panel=$("#td-panel");
  if(!panel||!window.FF_TD)return;
  panel.innerHTML=tdPanelHtml(state.tdApp,state.tdScreen);
  panel.scrollTop=0; /* Next part / tap: naya part top se */
  var descP=panel.querySelector(".td-desc-panel");
  if(descP)descP.scrollTop=0;
  panel.classList.remove("panel-swap");void panel.offsetHeight;
  panel.classList.add("panel-swap");
  panel.classList.toggle("sheet-open",!!state.tdSheet);
  var veil=$("#td-sheet-veil");
  if(veil)veil.classList.toggle("show",!!state.tdSheet);
  bindTdPanel();
}
function tdSelectNode(id){
  state.tdNode=id;state.tdSheet=true;
  var scr=$("#td-live-screen");
  var rerender=false;
  if(id==="ap-hero-image"&&window.FF_TD){FF_TD.setGallery(true);rerender=true}
  if(id==="ap-gallery-close"&&window.FF_TD){FF_TD.setGallery(false);rerender=true}
  if(/^nd-tab-/.test(id)&&window.FF_TD){
    FF_TD.setNetflixTab(id.replace("nd-tab-",""));rerender=true;
  }
  if(rerender&&scr){
    scr.innerHTML=FF_TD.tdPhone(state.tdScreen);
    bindTdRegions();
  }
  tdApplyOutline();
  tdRefreshPanel();
  tdScrollSelectedIntoView();
}
function closeTdSheet(){
  var panel=$("#td-panel");
  if(!panel||!panel.classList.contains("sheet-open"))return false;
  state.tdSheet=false;
  panel.classList.remove("sheet-open");panel.style.transform="";
  var veil=$("#td-sheet-veil");if(veil)veil.classList.remove("show");
  if(!$("#td-live-screen")&&window.innerWidth<=860&&!reducedMotion())
    setTimeout(function(){if(!state.tdSheet)render()},280);
  return true;
}
/* Previous / Next inspectable parts ke beech chalte hain. Kinare par
   ruk jate hain — Part 1 se aakhri par chhalang nahi. */
function tdNextPart(dir){
  dir=dir<0?-1:1;
  if(state.tdApp==="WhatsApp"&&state.tdScreen==="whatsapp"){
    var keys=Object.keys(WA_COMPONENTS);
    var i=keys.indexOf(state.tdSelected);
    var ni=i+dir;
    if(ni<0||ni>=keys.length)return;
    state.tdSelected=keys[ni];
    state.tdInstance=keys[ni]==="bubble-in"?"in1":
      keys[ni]==="bubble-out"?"out1":"";
    state.tdSheet=true;
    _tdSheetWasOpen=true;_tdPanelNext=true;
    render();tdScrollSelectedIntoView();return;
  }
  if(!window.FF_TD||!FF_TD.TEARDOWNS[state.tdScreen])return;
  var item=FF_TD.TEARDOWNS[state.tdScreen];
  var idx=FF_TD.tdIndex(item);
  var parts=(item.hotspots||[]).filter(function(id){return idx.map[id]});
  if(!parts.length)return;
  var cur=tdLiveNode(state.tdScreen).id;
  var j=parts.indexOf(cur);
  var nj=(j<0?0:j)+dir;
  if(nj<0||nj>=parts.length)return;
  tdSelectNode(parts[nj]);
}
function bindTdPanel(){
  var nextPart=$("#td-next-part");
  if(nextPart)nextPart.onclick=function(){tdNextPart(1)};
  var prevPart=$("#td-prev-part");
  if(prevPart)prevPart.onclick=function(){tdNextPart(-1)};
  var close=$("#td-close");
  if(close)close.onclick=function(){closeTdSheet()};
  var veil=$("#td-sheet-veil");
  if(veil&&!veil.dataset.bound){veil.dataset.bound="1";
    veil.addEventListener("click",function(){closeTdSheet()})}
  var panel=$("#td-panel");
  var descTab=panel?panel.querySelector(".td-desc-panel"):null;
  if(descTab&&window.innerWidth>860)descTab.setAttribute("tabindex","0");
  if(panel&&!panel.dataset.sheetBound){panel.dataset.sheetBound="1";
    var drag=null;
    panel.addEventListener("pointerdown",function(e){
      if(window.innerWidth>860||!panel.classList.contains("sheet-open"))return;
      if(panel.scrollTop>0&&!(e.target.closest&&e.target.closest(".td-panel-head")))return;
      drag={id:e.pointerId,y:e.clientY,dy:0};
    });
    panel.addEventListener("pointermove",function(e){
      if(!drag||e.pointerId!==drag.id)return;
      drag.dy=Math.max(0,e.clientY-drag.y);
      if(drag.dy>4)panel.style.transform="translateY("+drag.dy+"px)";
    });
    function endDrag(e){
      if(!drag||e.pointerId!==drag.id)return;
      var dy=drag.dy;drag=null;panel.style.transform="";
      if(dy>70)closeTdSheet();
    }
    panel.addEventListener("pointerup",endDrag);
    panel.addEventListener("pointercancel",endDrag);
  }
  var chart=$("#td-chart");
  if(chart)tdFlowPaint(false);
}
function bindTdRegions(){
  var scr=$("#td-live-screen");if(!scr)return;
  Array.prototype.forEach.call(scr.querySelectorAll(".td-region"),function(el){
    el.setAttribute("tabindex","0");
    el.setAttribute("role","button");
    el.setAttribute("aria-label","Inspect: "+(el.getAttribute("data-widget")||"widget"));
  });
}
function bindTeardowns(){
  Array.prototype.forEach.call(document.querySelectorAll("[data-td-filter]"),function(b){
    b.onclick=function(){if(state.tdFilter===b.getAttribute("data-td-filter"))return;
      capturePill(b);_animCardsNext=true;
      state.tdFilter=b.getAttribute("data-td-filter");render()}});
  Array.prototype.forEach.call(document.querySelectorAll("[data-td-screen]"),function(b){
    b.onclick=function(){
      if(state.tdScreen===b.getAttribute("data-td-screen"))return;
      capturePill(b);_tdScreenNext=true;_tdPanelNext=true;
      state.tdScreen=b.getAttribute("data-td-screen");
      state.tdNode=null;state.tdSheet=false;
      state.tdSelected="appbar";state.tdInstance="";
      if(window.FF_TD){FF_TD.setGallery(false);FF_TD.setNetflixTab("episodes")}
      render();
    }});
  /* WhatsApp chat screen (kept as approved) */
  Array.prototype.forEach.call(document.querySelectorAll("[data-td]"),function(b){
    b.onclick=function(e){
      var inner=e.target.closest("[data-td-inner]");
      if(!inner){
        var waScr=tdCalloutScreen();
        var near=waScr?tdNearSmall(waScr,e.clientX,e.clientY,b,
          "[data-td-inner]"):null;
        if(near)inner=near;
      }
      state.tdSelected=inner?inner.getAttribute("data-td-inner"):b.getAttribute("data-td");
      state.tdInstance=b.getAttribute("data-td-inst")||"";
      _tdSheetWasOpen=!!state.tdSheet;
      state.tdSheet=true;_tdPanelNext=true;
      render();tdScrollSelectedIntoView();
    }});
  if($("#td-loading")){
    ensureTeardowns().then(function(){
      var r=parseRoute();
      if(r.name==="teardown")render();
    }).catch(function(){
      var el=$("#td-loading");
      if(el)el.innerHTML='<span class="load-note">This teardown could not load. '+
        "Check your connection and try again.</span>"+
        '<p style="margin-top:14px"><button type="button" class="btn" id="td-retry">Try again</button></p>';
      var rb=$("#td-retry");
      if(rb)rb.onclick=function(){render()};
    });
    return;
  }
  var scr=$("#td-live-screen");
  if(scr){
    bindTdRegions();
    tdApplyOutline();
    scr.addEventListener("click",function(e){
      var region=e.target.closest?e.target.closest(".td-region"):null;
      if(region&&scr.contains(region)){
        var near=tdNearSmall(scr,e.clientX,e.clientY,region,".td-region");
        tdSelectNode((near||region).getAttribute("data-node"));
      }
    });
    scr.addEventListener("keydown",function(e){
      if(e.key!=="Enter"&&e.key!==" ")return;
      var region=e.target.closest?e.target.closest(".td-region"):null;
      if(region&&scr.contains(region)){
        e.preventDefault();
        tdSelectNode(region.getAttribute("data-node"));
      }
    });
    bindTdPanel();
  }else{
    bindTdPanel();
    var waScr2=tdCalloutScreen();
    if(waScr2){tdBindCalloutRepaint(waScr2);tdPaintCallout()}
  }
}

/* ---------- resources ---------- */
/* Payment lives on the secure store server (UPI + book file never on
   this static site). Buy opens the server payment page, which creates
   the order and redirects to QR / Pay with UPI app / timer. */
var BOOK_BUY_URL="https://rankupstudy.pythonanywhere.com/buy/zero-to-apk";
var _bookPopupNext=false,_previewZoom=false;
function bookTitleHTML(){
  return '<div class="res-book-text">' +
   '<h3>Zero to APK \u2014 The 21-Day Flutter Book</h3>' +
   '<p class="res-book-tagline">21 days. 5 real apps. One APK you can share.</p></div>';
}
function bookActionsHTML(){
  return '<div class="res-book-actions">' +
   '<button class="btn btn-quiet" data-book-details>Details</button>' +
   '<button class="btn btn-quiet" data-book-preview>Preview</button>' +
   '<a class="btn btn-primary open-btn" href="'+BOOK_BUY_URL+'" aria-label="Buy Zero to APK for \u20b949">Buy</a></div>';
}
function viewResources(){
  var head='<div class="res-book-head">' +
    '<img class="res-book-cover" src="zero-to-apk-cover.jpg?v='+FF_V+'" alt="Zero to APK book cover" width="560" height="792">' +
    bookTitleHTML() +
    '<span class="res-book-price">\u20b949</span></div>';
  var body=head+
    '<div class="res-book-foot">' +
     '<span class="res-book-kind">Book \u00b7 PDF</span>' +
     bookActionsHTML() +
    '</div>';
  return '<div class="p-wrap"><div class="p-headrow"><h1>Resources</h1></div>' +
   '<div class="card-grid"><div class="mini-card res-book-card" id="book-card">' +
   body+'</div></div></div>';
}
function bindBookButtons(root){
  Array.prototype.forEach.call(root.querySelectorAll("[data-book-details]"),function(b){
    b.onclick=openBookDetails});
  Array.prototype.forEach.call(root.querySelectorAll("[data-book-preview]"),function(b){
    b.onclick=openBookPreview});
}
function openBookDetails(){
  $("#modal-box").className="modal bk-modal";
  showModal('<div class="bk-pop">' +
   '<img class="bk-pop-cover" src="zero-to-apk-cover.jpg?v='+FF_V+'" alt="Zero to APK book cover" width="560" height="792">' +
   '<div class="bk-pop-text"><h2>Zero to APK \u2014 The 21-Day Flutter Book</h2>' +
   '<p class="bk-pop-meta">135 pages \u00b7 21 chapters \u00b7 5 apps \u00b7 PDF</p>' +
   '<p class="bk-pop-price">\u20b949</p></div>' +
   '<button class="bk-close" id="bk-close" aria-label="Close details">\u00d7</button></div>' +
   '<h4 class="bk-h">What you will learn</h4>' +
   '<ul class="bk-list">' +
    '<li>Dart \u2014 only what you need to start</li>' +
    '<li>Layout, lists, navigation, state and forms</li>' +
    '<li>Data from the internet and saving data on the phone</li>' +
    '<li>Clean design, reading errors without fear</li>' +
    '<li>Making and sharing your APK</li></ul>' +
   '<p class="bk-note">This book builds your foundation. It does not make you a full ' +
    'Flutter developer in 21 days. Provider, Firebase and Play Store are brief here; ' +
    'they come in Level 2.</p>' +
   '<div class="modal-actions bk-pop-actions">' +
   '<button class="btn btn-quiet" data-book-preview>Preview</button>' +
   '<a class="btn btn-primary" href="'+BOOK_BUY_URL+'">Buy \u00b7 \u20b949</a></div>');
  $("#bk-close").onclick=hideModal;
  bindBookButtons($("#modal-box"));
}
function previewPagesHTML(){
  var out="";
  for(var i=1;i<=5;i++){
    out+='<img class="bk-viewer-page'+(_previewZoom?" zoomed":"")+'" ' +
     'src="zero-to-apk-preview-page-'+i+'.jpg?v='+FF_V+'" ' +
     'alt="Zero to APK free preview, page '+i+' of 5" loading="'+(i===1?"eager":"lazy")+'">';
  }
  return out;
}
function openBookPreview(){
  _previewZoom=false;
  $("#modal-box").className="modal bk-viewer-modal";
  showModal('<div class="bk-viewer-head">' +
   '<div><h2>Zero to APK</h2><p>Free preview</p></div>' +
   '<button class="bk-close" id="bk-close" aria-label="Close preview">\u00d7</button></div>' +
   '<div class="bk-viewer-body" id="bk-viewer-body" tabindex="0" aria-label="Free preview pages, scroll to read">'+previewPagesHTML()+'</div>' +
   '<div class="bk-viewer-foot">' +
   '<span class="bk-viewer-count" id="bk-count">Page 1 of 5</span>' +
   '<button class="btn btn-quiet" id="bk-zoom" aria-pressed="false">Zoom</button></div>');
  var body=$("#bk-viewer-body");
  function updateCount(){
    var pages=body.querySelectorAll(".bk-viewer-page"),current=1;
    for(var i=0;i<pages.length;i++){
      if(pages[i].offsetTop<=body.scrollTop+body.clientHeight*0.4)current=i+1;
    }
    $("#bk-count").textContent="Page "+current+" of 5";
  }
  body.addEventListener("scroll",updateCount,{passive:true});
  $("#bk-close").onclick=hideModal;
  $("#bk-zoom").onclick=function(){
    _previewZoom=!_previewZoom;
    Array.prototype.forEach.call(body.querySelectorAll(".bk-viewer-page"),function(img){
      img.classList.toggle("zoomed",_previewZoom);
    });
    $("#bk-zoom").setAttribute("aria-pressed",_previewZoom?"true":"false");
    updateCount();
  };
  updateCount();
}
function openResource(title){
  if((location.hash||"")==="#/resources")openBookDetails();
  else{_bookPopupNext=true;location.hash="#/resources"}
}
function bindResources(){
  bindBookButtons(document);
  if(_bookPopupNext){_bookPopupNext=false;openBookDetails()}
}

/* ---------- profile and auth ---------- */
function friendlyAuthError(e){
  var code=e&&e.code?e.code:"";
  var map={
   "auth/wrong-password":"That password is incorrect. Try again.",
   "auth/user-not-found":"No account was found for that email.",
   "auth/email-already-in-use":"An account already exists for that email. Try logging in.",
   "auth/weak-password":"Use a stronger password with at least 6 characters.",
   "auth/network-request-failed":"Network issue. Check your connection and try again.",
   "auth/invalid-email":"Enter a valid email address.",
   "auth/too-many-requests":"Too many attempts. Wait a little, then try again.",
   "auth/operation-not-allowed":"That sign-in method is not enabled yet.",
   "auth/unauthorized-domain":"This site domain needs to be added in Firebase Authentication settings.",
   "auth/invalid-credential":"The email or password does not match an account.",
   "auth/invalid-login-credentials":"The email or password does not match an account.",
   "auth/popup-closed-by-user":"The Google window was closed before finishing. Try again."};
  return map[code]||(code?"Something went wrong ("+code+"). Try again.":"Something went wrong. Try again.");
}
/* Login form stability (1798082000): a failed Firebase load must never
   re-render the form in a loop (render -> bindProfile -> ensureFirebase
   -> fail -> render detached the inputs while typing). Failures now
   update only the error banner in place, auto-retries are cooldown-
   guarded with exponential backoff, and typed text/focus survive any
   unavoidable re-render via the in-memory draft below (never stored). */
var _authDraft={name:"",email:"",pass:""};
function captureAuthDraft(){
  var n=$("#auth-name"),e=$("#auth-email"),p=$("#auth-pass");
  if(n)_authDraft.name=n.value;
  if(e)_authDraft.email=e.value;
  if(p)_authDraft.pass=p.value;
  var a=document.activeElement;
  return (a&&(a.id==="auth-name"||a.id==="auth-email"||a.id==="auth-pass"))?
    {id:a.id,start:a.selectionStart,end:a.selectionEnd}:null;
}
function restoreAuthDraft(focus){
  var n=$("#auth-name"),e=$("#auth-email"),p=$("#auth-pass");
  if(n)n.value=_authDraft.name;
  if(e)e.value=_authDraft.email;
  if(p)p.value=_authDraft.pass;
  if(focus){
    var el=document.getElementById(focus.id);
    if(el){el.focus();
      try{el.setSelectionRange(focus.start,focus.end)}catch(err){}}
  }
}
function authUnavailableHtml(){
  return '<div class="auth-error" id="auth-unavailable" role="alert">'+
   '<span>Login could not load. Check your connection and try again.</span>'+
   '<button type="button" class="btn btn-quiet" id="auth-retry">Try again</button></div>';
}
function bindAuthRetry(){
  var rb=$("#auth-retry");
  if(!rb||rb._ffBound)return;
  rb._ffBound=true;
  rb.onclick=function(){
    rb.disabled=true;rb.textContent="Trying again\u2026";
    ensureFirebase(true).then(function(){
      if(!auth)markAuthUnavailable();
    });
  };
}
/* Show the unavailable state WITHOUT replacing #app when the form is on
   screen: same input elements, same typed text, same focus. Only the
   cached-account placeholder (no form yet) gets a single render, and
   bindProfile's auto-load is cooldown-guarded so it cannot loop. */
function setAuthActionsDisabled(off){
  ["#auth-submit","#auth-google"].forEach(function(sel){
    var el=$(sel);if(el)el.disabled=off});
  var f=$("#auth-form");
  if(f)f.setAttribute("aria-disabled",off?"true":"false");
}
function markAuthUnavailable(){
  state.authUnavailable=true;state.authReady=true;
  /* Firebase unreachable is not proof of sign-out: a known account
     keeps its name chip + cached dashboard; only a real signed-out
     result clears them. Profile still shows the form + Try again. */
  if(!state.user&&!_cachedAuth)_authGuestConfirmed=true;
  var form=$("#auth-form");
  if(!form){
    if(parseRoute().name==="profile")render();
    else renderNav(parseRoute().name);
    return;
  }
  renderNav(parseRoute().name);
  var old=$("#auth-unavailable");
  if(old){
    var rb=$("#auth-retry");
    if(rb){rb.disabled=false;rb.textContent="Try again"}
    bindAuthRetry();
    setAuthActionsDisabled(true);
    return;
  }
  var holder=document.createElement("div");
  holder.innerHTML=authUnavailableHtml();
  form.parentNode.insertBefore(holder.firstChild,form);
  bindAuthRetry();
  setAuthActionsDisabled(true);
}
function clearAuthUnavailable(){
  state.authUnavailable=false;
  var old=$("#auth-unavailable");
  if(old&&old.parentNode)old.parentNode.removeChild(old);
  if(typeof _authSubmitting==="undefined"||!_authSubmitting)
    setAuthActionsDisabled(false);
}
/* ---------- profile quiz history + result PDF ---------- */
var _pfAttempts=[];
function quizAttempts(){
  var out=[];
  LESSONS.forEach(function(l){
    (state.progress.quizHistory[l.quizId]||[]).forEach(function(h){
      out.push({kind:"quiz",num:l.num,quizId:l.quizId,
        title:"Quiz "+l.num+" · "+l.title,
        score:h.score,total:h.total,pct:h.pct,at:h.at||0,
        ans:Array.isArray(h.ans)?h.ans:null,
        lang:h.lang==="hi"?"hi":"en",
        qs:Array.isArray(h.qs)?h.qs:null});
    });
  });
  (state.progress.dailyHistory||[]).forEach(function(h){
    var l=h.num?lessonByNum(h.num):null;
    out.push({kind:"daily",num:h.num||0,quizId:l?l.quizId:null,
      title:"Daily quiz"+(l?" · Lesson "+l.num+" · "+l.title:""),
      score:h.score,total:h.total,pct:h.pct,at:h.at||0,
      ans:Array.isArray(h.ans)?h.ans:null,
      lang:h.lang==="hi"?"hi":"en",
      qs:Array.isArray(h.qs)?h.qs:null});
  });
  /* Older builds kept only the latest daily result, without answers
     or which questions were asked. Show it too, honestly labelled. */
  var dq=state.progress.dailyQuiz;
  if(dq&&!out.some(function(e){return e.kind==="daily"&&
      Math.abs(e.at-dq.at)<60000&&e.score===dq.score&&
      e.total===dq.total})){
    out.push({kind:"daily",num:0,quizId:null,title:"Daily quiz",
      score:dq.score,total:dq.total,pct:dq.pct,at:dq.at||0,
      ans:null,lang:"en",qs:null});
  }
  /* Attempt number (chronological, per quiz / per daily) and best
     score on that quiz, for the PDF result summary. */
  var groups={};
  out.slice().sort(function(a,b){return a.at-b.at}).forEach(function(e){
    var k=e.kind==="daily"?"daily":e.quizId;
    groups[k]=groups[k]||[];
    groups[k].push(e);
  });
  Object.keys(groups).forEach(function(k){
    var g=groups[k],best=null;
    g.forEach(function(e,i){e.attemptNo=i+1;e.attemptsTotal=g.length;
      if(e.pct!=null&&(best==null||e.pct>best))best=e.pct});
    g.forEach(function(e){e.bestPct=best});
  });
  out.sort(function(a,b){return b.at-a.at});
  return out;
}
function pfDate(at){
  if(!at)return "";
  try{return new Date(at).toLocaleDateString("en-IN",
    {day:"numeric",month:"short",year:"numeric"})}
  catch(e){return new Date(at).toDateString()}
}
function pfHistoryHtml(){
  _pfAttempts=quizAttempts();
  var head='<div class="pf-hist-head"><div><h2>Quiz history</h2>'+
    (_pfAttempts.length?'<p class="pf-note">'+_pfAttempts.length+
      (_pfAttempts.length===1?" attempt":" attempts")+
      " \u00b7 latest first</p>":"")+'</div>'+
    '<button class="pf-hist-x" id="pf-hist-close" type="button" '+
    'aria-label="Close quiz history">\u2715</button></div>';
  if(!_pfAttempts.length)
    return head+'<div class="pf-hist-body"><p class="pf-note pf-hist-empty">'+
      "No quiz attempts yet. "+
      "Your results will appear here, with a PDF for each one.</p></div>";
  var rows=_pfAttempts.map(function(e,i){
    var passed=e.pct>=PASS_PERCENT;
    var meta=[pfDate(e.at),
      (e.score!=null&&e.total!=null)?e.score+"/"+e.total:null,
      e.pct!=null?e.pct+"%":null].filter(Boolean).join(" · ");
    return '<div class="pf-hrow'+(i>=5?" pf-hist-extra":"")+'"'+
      (i>=5?" hidden":"")+'><div class="pf-t"><b>'+esc(e.title)+
      "</b><span>"+esc(meta)+'</span></div>'+
      '<span class="pf-hist-side"><span class="pill pf-hist-tag '+
      (passed?"pill-current":"pf-pill-fail")+'">'+
      (passed?"Passed":"Not passed")+"</span>"+
      '<button class="pf-pdf-btn" type="button" data-i="'+i+
      '" aria-label="Download PDF for '+esc(e.title)+'">PDF</button></span></div>';
  }).join("");
  var more=_pfAttempts.length>5?
    '<button class="pf-btn38 pf-hist-more" id="pf-hist-more" type="button">'+
    "Show all "+_pfAttempts.length+" attempts</button>":"";
  return head+'<div class="pf-hist-body"><div class="pf-rows pf-hist-rows">'+
    rows+"</div>"+more+"</div>";
}

/* Hand-built PDF (no library, nothing added to first load).
   Standard Helvetica, A4, wrapped text, page breaks, footer. */
var _pdfCtx=null;
function pdfTextWidth(t,size,bold){
  if(!_pdfCtx)_pdfCtx=document.createElement("canvas").getContext("2d");
  _pdfCtx.font=(bold?"700 ":"400 ")+size+"px Helvetica, Arial, sans-serif";
  return _pdfCtx.measureText(t).width*1.04;
}
function pdfWrap(t,size,bold,maxW){
  var words=String(t).split(/\s+/).filter(Boolean),lines=[],cur="";
  words.forEach(function(w){
    while(pdfTextWidth(w,size,bold)>maxW&&w.length>1){
      var cut=w.length-1;
      while(cut>1&&pdfTextWidth(w.slice(0,cut),size,bold)>maxW)cut--;
      if(cur){lines.push(cur);cur=""}
      lines.push(w.slice(0,cut));w=w.slice(cut);
    }
    var next=cur?cur+" "+w:w;
    if(pdfTextWidth(next,size,bold)<=maxW)cur=next;
    else{lines.push(cur);cur=w}
  });
  if(cur)lines.push(cur);
  return lines.length?lines:[""];
}
function pdfBytes(s){
  var map={"—":151,"–":150,"‘":145,"’":146,"“":147,"”":148,
    "•":149,"…":133,"₹":null,"✓":null,"✗":null,"→":null,"·":183};
  var out=[];
  for(var i=0;i<s.length;i++){
    var c=s[i],code=s.charCodeAt(i);
    if(c==="₹"){out.push(82,115,46);continue}
    if(c==="✓"){out.push(40,114,105,103,104,116,41);continue}
    if(c==="✗"){out.push(40,119,114,111,110,103,41);continue}
    if(c==="→"){out.push(45,62);continue}
    if(map[c]!=null){out.push(map[c]);continue}
    out.push(code<256?code:63);
  }
  return out;
}
function buildPdfBlob(items){
  var W=595,H=842,ML=48,MR=48,TOP=64,BOT=58,maxW=W-ML-MR;
  var pages=[[]],y=H-TOP;
  function newPage(){pages.push([]);y=H-TOP}
  items.forEach(function(it){
    if(it.box){
      var rowH=23,boxH=it.box.length*rowH+14;
      if(y-(it.gap||0)-boxH<BOT&&pages[pages.length-1].length)newPage();
      y-=it.gap||0;
      pages[pages.length-1].push({box:it.box,yTop:y,h:boxH,rowH:rowH});
      y-=boxH;return;
    }
    if(it.rule){
      if(y<BOT+20)newPage();
      y-=it.gap||10;
      pages[pages.length-1].push({rule:true,y:y,color:it.color});
      y-=6;return;
    }
    var size=it.size||11,leading=it.leading||size*1.45,
      indent=it.indent||0;
    var lines=pdfWrap(it.t,size,it.bold,maxW-indent);
    var need=(it.gap||0)+leading*(it.keep?Math.min(lines.length+2,4)
      :lines.length);
    if(y-need<BOT&&pages[pages.length-1].length)newPage();
    y-=it.gap||0;
    lines.forEach(function(ln){
      if(y-leading<BOT)newPage();
      y-=leading;
      pages[pages.length-1].push({t:ln,x:ML+indent,y:y,size:size,
        bold:it.bold,color:it.color||[0.09,0.09,0.1]});
    });
  });
  function escPdf(t){
    return t.replace(/\\/g,"\\\\").replace(/\(/g,"\\(")
      .replace(/\)/g,"\\)");
  }
  var objects=[];
  function addObj(body){objects.push(body);return objects.length}
  var fontId=addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica "+
    "/Encoding /WinAnsiEncoding >>");
  var fontBId=addObj("<< /Type /Font /Subtype /Type1 "+
    "/BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
  var pageIds=[];
  pages.forEach(function(lines,pi){
    var ops=[];
    lines.forEach(function(ln){
      var c=ln.color||[0.09,0.09,0.1];
      if(ln.box){
        var top=ln.yTop,bot=top-ln.h;
        ops.push("0.965 0.965 0.955 rg "+ML+" "+bot.toFixed(1)+" "+maxW+
          " "+ln.h+" re f");
        ops.push("0.85 0.85 0.83 RG 0.8 w "+ML+" "+bot.toFixed(1)+" "+
          maxW+" "+ln.h+" re S");
        ln.box.forEach(function(row,i){
          var ry=top-7-(i+1)*ln.rowH+8;
          if(i)ops.push("0.9 0.9 0.88 RG 0.6 w "+(ML+14)+" "+
            (ry+15).toFixed(1)+" m "+(W-MR-14)+" "+(ry+15).toFixed(1)+" l S");
          ops.push("BT /F1 10.5 Tf 0.4 0.4 0.42 rg 1 0 0 1 "+(ML+14)+
            " "+ry.toFixed(1)+" Tm ("+escPdf(row[0])+") Tj ET");
          var vc=row[2]||[0.09,0.09,0.1];
          ops.push("BT /F2 11 Tf "+vc[0]+" "+vc[1]+" "+vc[2]+
            " rg 1 0 0 1 "+(ML+190)+" "+ry.toFixed(1)+" Tm ("+
            escPdf(row[1])+") Tj ET");
        });
        return;
      }
      if(ln.rule){
        ops.push(c[0]+" "+c[1]+" "+c[2]+" rg "+ML+" "+ln.y.toFixed(1)+
          " "+maxW+" 2 re f");
        return;
      }
      ops.push("BT /"+(ln.bold?"F2":"F1")+" "+ln.size+" Tf "+
        c[0]+" "+c[1]+" "+c[2]+" rg 1 0 0 1 "+ln.x.toFixed(1)+" "+
        ln.y.toFixed(1)+" Tm ("+escPdf(ln.t)+") Tj ET");
    });
    var foot="FlutterForward · Page "+(pi+1)+" of "+pages.length;
    ops.push("0.85 0.85 0.83 RG 0.7 w "+ML+" 46 m "+(W-MR)+" 46 l S");
    ops.push("BT /F1 9 Tf 0.45 0.45 0.47 rg 1 0 0 1 "+ML+
      " 34 Tm ("+escPdf(foot)+") Tj ET");
    var stream=ops.join("\n");
    var contentId=addObj("<< /Length "+pdfBytes(stream).length+
      " >>\nstream\n"+stream+"\nendstream");
    pageIds.push(addObj("<< /Type /Page /Parent PAGES_ID /MediaBox [0 0 "+
      W+" "+H+"] /Resources << /Font << /F1 "+fontId+" 0 R /F2 "+
      fontBId+" 0 R >> >> /Contents "+contentId+" 0 R >>"));
  });
  var pagesId=addObj("<< /Type /Pages /Kids ["+
    pageIds.map(function(id){return id+" 0 R"}).join(" ")+
    "] /Count "+pageIds.length+" >>");
  objects=objects.map(function(o){return o.replace("PAGES_ID",pagesId)});
  var catalogId=addObj("<< /Type /Catalog /Pages "+pagesId+" 0 R >>");
  var bytes=[],offsets=[];
  function pushStr(s){pdfBytes(s).forEach(function(b){bytes.push(b)})}
  pushStr("%PDF-1.4\n");
  objects.forEach(function(body,i){
    offsets[i]=bytes.length;
    pushStr((i+1)+" 0 obj\n"+body+"\nendobj\n");
  });
  var xref=bytes.length;
  pushStr("xref\n0 "+(objects.length+1)+"\n0000000000 65535 f \n");
  offsets.forEach(function(off){
    var s=String(off);while(s.length<10)s="0"+s;
    pushStr(s+" 00000 n \n");
  });
  pushStr("trailer\n<< /Size "+(objects.length+1)+" /Root "+catalogId+
    " 0 R >>\nstartxref\n"+xref+"\n%%EOF");
  return new Blob([new Uint8Array(bytes)],{type:"application/pdf"});
}
function attemptQuestions(e){
  if(!e.num)return [];
  var quiz=QUIZZES.filter(function(q){return q.id===e.quizId})[0]||
    QUIZZES[e.num-1];
  if(!quiz)return [];
  var all=(e.lang==="hi"&&window.FF_QUIZ_HI&&FF_QUIZ_HI[quiz.id]&&
    FF_QUIZ_HI[quiz.id].length)?FF_QUIZ_HI[quiz.id]:quiz.questions_en;
  if(!all)return [];
  var idx=e.qs&&e.qs.length?e.qs:
    all.map(function(_,i){return i}).slice(0,e.total||all.length);
  return idx.map(function(qi){return all[qi]}).filter(Boolean);
}
function downloadAttemptPdf(e,btn){
  if(btn){btn.disabled=true;btn.textContent="…"}
  ensureDataCore().then(function(){
    var hi=e.lang==="hi",passed=e.pct>=PASS_PERCENT;
    var ink=[0.09,0.09,0.1],muted=[0.4,0.4,0.42],
      green=[0.05,0.4,0.2],red=[0.7,0.15,0.12];
    var when=e.at?new Date(e.at).toLocaleString("en-IN",
      {day:"numeric",month:"short",year:"numeric",
       hour:"numeric",minute:"2-digit"}):"\u2014";
    var wrongCount=(e.total!=null&&e.score!=null)?e.total-e.score:null;
    var summary=[
      [hi?"Learner":"Learner",userName()],
      [hi?"Quiz":"Quiz",e.title],
      [hi?"Date aur time":"Date and time",when],
      [hi?"Score":"Score",e.score+" / "+e.total],
      [hi?"Percentage":"Percentage",e.pct+"%"],
      [hi?"Result":"Result",
        passed?(hi?"Pass":"Passed"):(hi?"Pass nahi hua":"Not passed"),
        passed?green:red],
      [hi?"Pass mark":"Pass mark",PASS_PERCENT+"%"],
      [hi?"Sahi jawab":"Correct answers",String(e.score)],
      [hi?"Galat jawab":"Wrong answers",
        wrongCount==null?"\u2014":String(wrongCount)]
    ];
    if(e.attemptNo)summary.push([
      hi?"Attempt":"Attempt",
      e.attemptNo+" of "+e.attemptsTotal+
        (e.kind==="daily"?(hi?" (daily quiz)":" (daily quiz)")
          :(hi?" (is quiz par)":" (on this quiz)"))]);
    if(e.bestPct!=null)summary.push([
      hi?"Is quiz par best score":"Best score on this quiz",
      e.bestPct+"%"]);
    summary.push([hi?"Current rank":"Current rank",
      RANKS[rankIndex()][0]]);
    var items=[
      {t:"FlutterForward",size:20,bold:true,color:ink},
      {t:hi?"Quiz ka result":"Quiz result",size:11,color:muted,gap:2},
      {rule:true,color:green,gap:12},
      {t:hi?"Result summary":"Result summary",size:15,bold:true,
       color:ink,gap:10},
      {box:summary,gap:8}
    ];
    var questions=attemptQuestions(e);
    if(!e.ans){
      items.push({t:hi?
        "Is attempt ke sawal-jawab save nahi the, isliye neeche sirf sawal aur sahi jawab hain. Tumhara jawab record nahi hai.":
        "Your answers were not recorded for this attempt, so below you will see each question with the correct answer only.",
        size:11,color:muted,gap:12});
    }
    if(!questions.length){
      items.push({t:hi?
        "Is attempt ke sawal ab uplabdh nahi hain, isliye PDF me sirf result summary hai.":
        "The questions for this attempt are no longer available, so this PDF has the result summary only.",
        size:11,color:muted,gap:12});
    }
    questions.forEach(function(q,i){
      var picked=e.ans?e.ans[i]:null;
      var right=picked!=null&&picked>=0&&picked===q.answer;
      var mark=!e.ans?"":right?(hi?"  [Sahi]":"  [Correct]")
        :(hi?"  [Galat]":"  [Wrong]");
      items.push({t:"Q"+(i+1)+". "+q.q+mark,size:11.5,bold:true,
        color:ink,gap:16,keep:true});
      items.push({t:(hi?"Tumhara jawab: ":"Your answer: ")+
        (!e.ans?(hi?"record nahi hai":"not recorded")
          :picked!=null&&picked>=0&&q.options[picked]!=null
            ?q.options[picked]:(hi?"jawab nahi diya":"no answer")),
        size:11,color:right?green:ink,indent:14,gap:3});
      items.push({t:(hi?"Sahi jawab: ":"Correct answer: ")+
        q.options[q.answer],size:11,bold:true,color:green,
        indent:14,gap:2});
      if(q.explanation)
        items.push({t:(hi?"Wajah: ":"Why: ")+q.explanation,
          size:10.5,color:muted,indent:14,gap:2});
    });
    var blob=buildPdfBlob(items);
    var name=e.kind==="daily"?
      "FlutterForward-Daily-Quiz-Result.pdf":
      "FlutterForward-Quiz-"+e.num+"-Result.pdf";
    var a=document.createElement("a");
    a.href=URL.createObjectURL(blob);a.download=name;
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(a.href)},60000);
    if(btn){btn.disabled=false;btn.textContent="PDF"}
    toast("PDF downloaded.");
  }).catch(function(){
    if(btn){btn.disabled=false;btn.textContent="PDF"}
    toast("Could not make the PDF. Check your connection and try again.");
  });
}

function viewProfile(){
  if(!state.user&&_cachedAuth&&!_authGuestConfirmed&&!state.authUnavailable){
    return '<div class="p-wrap"><div class="profile-head">'+
     '<span class="avatar" aria-hidden="true">'+esc(_cachedAuth.initial)+
     '</span><div><h1>'+esc(_cachedAuth.name)+
     '</h1><p>Loading your account…</p></div></div></div>';
  }
  if(state.user){
    var name=userName(),ri=rankIndex(),pairs=rankDoneCount();
    var next=ri<RANKS.length-1?RANKS[ri+1]:null;
    var scores=topicScores();
    var avg=scores.length?Math.round(scores.reduce(function(a,t){return a+t.best},0)/scores.length):null;
    var journey=RANKS.map(function(r,idx){
      var cls=idx<ri?"done":idx===ri?"current":"";
      var sub=idx===ri?"You are here":idx===0?"Starting rank":r[1]+" pairs";
      return '<div class="pf-jstep '+cls+'"><span class="pf-node" aria-hidden="true"></span><b>'+
        r[0]+"</b><span>"+sub+"</span></div>"}).join("");
    var journeyNote="One pair is a lesson finished with its quiz passed. "+pairs+" done"+
      (next?", "+(next[1]-pairs)+" to "+next[0]+".":". You are at the top rank.");
    function pfRow(title,sub,val){
      return '<div class="pf-rrow"><div class="pf-t"><b>'+title+"</b>"+
        (sub?"<span>"+sub+"</span>":"")+'</div><span class="pf-val">'+val+"</span></div>"}
    var record=
      pfRow("Lessons done","",lessonsDoneCount()+" <small>of 40</small>")+
      '<button class="pf-rrow pf-expand-row" id="pf-hist-toggle" type="button"'+
       ' aria-haspopup="dialog">'+
       '<span class="pf-t"><b>Quizzes passed</b><span>Pass mark is 70%'+
       '</span></span>'+
       '<span class="pf-val">'+quizzesPassedCount()+
       ' <small>of 40</small></span>'+
       '<span class="pf-hist-open" aria-hidden="true">View history</span></button>'+
      ""+
      pfRow("Lesson + quiz pairs","What your rank counts",pairs)+
      pfRow("Average quiz score","Best attempt of each quiz",avg==null?"\u2014":avg+"%")+
      (next?pfRow("Next rank",next[0]+" at "+next[1]+" pairs",
        (next[1]-pairs)+" <small>pairs to go</small>")
       :pfRow("Next rank","You are at the top rank","\u2014"));
    /* Strong / weak topics, same rule as home: best score 90%+
       strong, under 70% needs revision, top 2 each. Kept quiet,
       as part of the record — not a dashboard card. */
    var pfStrong=scores.filter(function(t){return t.best>=90})
      .sort(function(a,b){return b.best-a.best||a.num-b.num}).slice(0,2);
    var pfWeak=scores.filter(function(t){return t.best<PASS_PERCENT})
      .sort(function(a,b){return a.best-b.best||a.num-b.num}).slice(0,2);
    function pfTopicRow(t,isWeak){
      return '<div class="pf-trow"><div class="pf-t"><b>'+esc(t.title)+
       '</b><span>Lesson '+t.num+' quiz</span></div>'+
       (isWeak?'<a class="pf-btn38" href="#/lesson/'+t.num+'">Revise</a>':"")+
       "</div>"}
    var pfTopics="";
    if(pfStrong.length||pfWeak.length){
      pfTopics='<div class="pf-topics"><h3>Your topics</h3>'+
       (pfStrong.length?'<p class="pf-topic-sect">Strong</p>'+
         pfStrong.map(function(t){return pfTopicRow(t,false)}).join(""):"")+
       (pfWeak.length?'<p class="pf-topic-sect">Needs revision</p>'+
         pfWeak.map(function(t){return pfTopicRow(t,true)}).join(""):"")+
       "</div>";
    }
    function pfSeg(id,opts,cur){
      return '<span class="pf-seg" id="'+id+'">'+opts.map(function(o){
        return '<button type="button" data-v="'+o[0]+'" class="'+(o[0]===cur?"on":"")+
          '" aria-pressed="'+(o[0]===cur)+"\">"+o[1]+"</button>"}).join("")+"</span>"}
    var account=
      '<div class="pf-rrow"><div class="pf-t"><b>Name</b><span>'+esc(name)+
       '</span></div><button class="pf-btn38" id="profile-edit-name" type="button">Edit name</button></div>'+
      '<div class="pf-rrow"><div class="pf-t"><b>Email</b><span>'+esc(state.user.email||"")+"</span></div></div>"+
      '<div class="pf-rrow"><div class="pf-t"><b>Password</b><span>We email you a reset link</span></div>'+
       '<button class="pf-btn38" id="profile-reset-pass" type="button">Reset password</button></div>'+
      '<div class="pf-rrow"><div class="pf-t"><b>Theme</b><span>Saved on this device</span></div>'+
       pfSeg("profile-theme",[["light","Light"],["dark","Dark"]],state.theme)+"</div>"+
      '<div class="pf-rrow"><div class="pf-t"><b>Lesson language</b><span>Inside lessons and quizzes</span></div>'+
       pfSeg("profile-lang",[["en","English"],["hi","Hinglish"]],state.lang)+"</div>";
    return '<div class="p-wrap"><div class="pf-stack">'+
     '<section class="pf-card"><div class="pf-idrow"><span class="pf-avatar" aria-hidden="true">'+
      esc(name.charAt(0).toUpperCase()||"L")+"</span><div><h1>"+esc(name)+"</h1><p>"+
      esc(state.user.email||"")+" \u00b7 "+RANKS[ri][0]+'</p></div>'+
      '<span class="pf-sp"><button class="pf-btn38 pf-logout" id="profile-logout" type="button">Log out</button></span></div></section>'+
     '<section class="pf-card"><h2>Your rank journey</h2><p class="pf-note">'+journeyNote+"</p>"+
      '<div class="pf-journey">'+journey+"</div></section>"+
     '<div class="pf-grid2">'+
      '<section class="pf-card"><h2>Your record</h2>'+
       '<p class="pf-note">Saved on your account, on every device.</p>'+
       '<div class="pf-rows">'+record+"</div>"+pfTopics+"</section>"+
      '<section class="pf-card"><h2>Account</h2><div class="pf-rows">'+account+"</div></section>"+
     "</div></div></div>";
  }
  var mode=state.authMode;
  var title=mode==="signup"?"Create your account":mode==="reset"?"Reset your password":"Log in";
  var sub=mode==="signup"?"One account saves your progress across all 40 lessons."
    :mode==="reset"?"Enter your email and we will send a reset link.":"";
  return '<div class="auth-col p-wrap"><div class="auth-card">'+
   "<h1>"+title+"</h1>"+(sub?'<p class="sub">'+sub+"</p>":"")+
   (state.authError?'<div class="auth-error" role="alert">'+esc(state.authError)+"</div>":"")+
   (state.authOk?'<div class="auth-ok" role="status">'+esc(state.authOk)+"</div>":"")+
   (state.authUnavailable?authUnavailableHtml():"")+
   '<form id="auth-form">'+
   (mode==="signup"?'<div class="field"><label for="auth-name">Your name</label>'+
     '<input id="auth-name" type="text" autocomplete="name" required></div>':"")+
   '<div class="field"><label for="auth-email">Email</label>'+
   '<input id="auth-email" type="email" autocomplete="email" required></div>'+
   (mode!=="reset"?'<div class="field"><label for="auth-pass">Password</label>'+
     '<input id="auth-pass" type="password" autocomplete="'+
     (mode==="signup"?"new-password":"current-password")+'" required minlength="6"></div>':"")+
   '<button class="btn btn-block" id="auth-submit" type="submit">'+
   (mode==="signup"?"Create account":mode==="reset"?"Send reset link":"Log in")+"</button></form>"+
   (mode!=="reset"?'<div class="or-line">or</div>'+
     '<button class="google-btn" id="auth-google"><span aria-hidden="true" style="font-weight:700">G</span>'+
     "<span>Continue with Google</span></button>":"")+
   '<div class="auth-alt">'+
   (mode==="login"?'<button id="auth-to-signup">New here? Create account</button>'+
     '<button id="auth-to-reset">Forgot password?</button>'
    :'<button id="auth-to-login">Back to log in</button>')+
   "</div></div>"+
   '</div>';
}
var _authSubmitting=false;
function bindProfile(){
  ensureFirebase();
  bindAuthRetry();
  setAuthActionsDisabled(!!state.authUnavailable&&!auth);
  ["#auth-name","#auth-email","#auth-pass"].forEach(function(sel){
    var el=$(sel);
    if(el)el.addEventListener("input",captureAuthDraft);
  });
  var lo=$("#profile-logout");if(lo)lo.onclick=confirmLogout;
  var en=$("#profile-edit-name");
  if(en)en.onclick=function(){
    showModal("<h2>Edit name</h2>"+
     '<div class="field"><label for="pf-name-input">Your name</label>'+
     '<input id="pf-name-input" type="text" autocomplete="name" maxlength="60" value="'+
     esc(userName())+'"></div>'+
     '<div class="modal-actions"><button class="btn btn-quiet" id="m-cancel">Cancel</button>'+
     '<button class="btn" id="m-save-name">Save name</button></div>');
    var inp=$("#pf-name-input");inp.focus();inp.select();
    $("#m-cancel").onclick=hideModal;
    function saveName(){
      var v=inp.value.trim();
      if(!v){inp.focus();return}
      if(v===userName()){hideModal();return}
      var b=$("#m-save-name");b.disabled=true;b.textContent="Saving\u2026";
      state.user.updateProfile({displayName:v}).then(function(){
        _writeAuthCache(v);hideModal();render();toast("Name updated.");
      }).catch(function(err){
        b.disabled=false;b.textContent="Save name";
        toast(friendlyAuthError(err));
      });
    }
    $("#m-save-name").onclick=saveName;
    inp.onkeydown=function(e){if(e.key==="Enter")saveName()};
  };
  var ht=$("#pf-hist-toggle");
  if(ht)ht.onclick=function(){
    showModal(pfHistoryHtml());
    $("#modal-box").classList.add("pf-hist-modal");
    var xc=$("#pf-hist-close");
    if(xc){xc.onclick=hideModal;xc.focus()}
    Array.prototype.forEach.call(document.querySelectorAll(".pf-pdf-btn"),
      function(b){
        b.onclick=function(){
          var e=_pfAttempts[parseInt(b.getAttribute("data-i"),10)];
          if(e)downloadAttemptPdf(e,b);
        };
      });
    var hm=$("#pf-hist-more");
    if(hm)hm.onclick=function(){
      var extra=document.querySelectorAll(".pf-hist-extra");
      var show=extra.length&&extra[0].hidden;
      Array.prototype.forEach.call(extra,function(r){r.hidden=!show});
      hm.textContent=show?"Show fewer attempts":
        "Show all "+_pfAttempts.length+" attempts";
    };
  };
  var rp=$("#profile-reset-pass");
  if(rp)rp.onclick=function(){
    if(!state.user||!state.user.email)return;
    var email=state.user.email;
    showModal("<h2>Reset your password?</h2><p>We will email a password "+
     "reset link to <b>"+esc(email)+"</b>. Your current password keeps "+
     "working until you use that link.</p>"+
     '<div class="modal-actions"><button class="btn btn-quiet" '+
     'id="m-cancel">Cancel</button>'+
     '<button class="btn" id="m-reset-pass">Send reset link</button></div>');
    $("#m-cancel").onclick=hideModal;
    $("#m-reset-pass").onclick=function(){
      if(!auth)return;
      var b=$("#m-reset-pass");
      b.disabled=true;b.textContent="Sending\u2026";
      auth.sendPasswordResetEmail(email).then(function(){
        hideModal();
        toast("Reset link sent to "+email+". Check your inbox.");
      }).catch(function(err){
        b.disabled=false;b.textContent="Send reset link";
        toast(friendlyAuthError(err));
      });
    };
  };
  function pfSegBind(id,cur,apply){
    var box=$(id);if(!box)return;
    Array.prototype.forEach.call(box.querySelectorAll("button"),function(b){
      b.onclick=function(){
        var v=b.getAttribute("data-v");
        if(v===cur())return;
        apply(v);
        Array.prototype.forEach.call(box.querySelectorAll("button"),function(x){
          var on=x.getAttribute("data-v")===v;
          x.classList.toggle("on",on);x.setAttribute("aria-pressed",on)});
      }});
  }
  pfSegBind("#profile-theme",function(){return state.theme},function(){toggleTheme()});
  pfSegBind("#profile-lang",function(){return state.lang},function(v){
    state.lang=v;saveUi({lang:v});
    document.documentElement.setAttribute("data-lang",v);
  });
  function setMode(m){_authSwapNext=true;state.authMode=m;state.authError="";state.authOk="";render()}
  var a=$("#auth-to-signup");if(a)a.onclick=function(){setMode("signup")};
  var b=$("#auth-to-reset");if(b)b.onclick=function(){setMode("reset")};
  var c=$("#auth-to-login");if(c)c.onclick=function(){setMode("login")};
  var form=$("#auth-form");
  if(form)form.onsubmit=function(e){
    e.preventDefault();
    if(state.authUnavailable&&!auth){
      toast("Login could not load. Tap Try again.");
      var rb=$("#auth-retry");if(rb)rb.focus();
      return;
    }
    var email=$("#auth-email").value.trim();
    var btn=$("#auth-submit");btn.disabled=true;_authSubmitting=true;
    btn.textContent=state.authMode==="signup"?"Creating account\u2026":
      state.authMode==="reset"?"Sending\u2026":"Logging in\u2026";
    if(!auth){ensureFirebase(true).then(function(){
      if(auth){if(form.requestSubmit)form.requestSubmit();
        else form.dispatchEvent(new Event("submit",{cancelable:true}))}
      else{_authSubmitting=false;btn.disabled=true;
        btn.textContent=state.authMode==="signup"?"Create account":
          state.authMode==="reset"?"Send reset link":"Log in";
        markAuthUnavailable()}
    });return}
    var done=function(err){_authSubmitting=false;
      if(err){state.authError=friendlyAuthError(err);state.authOk="";render()}
    };
    if(state.authMode==="reset"){
      btn.textContent="Sending…";
      auth.sendPasswordResetEmail(email).then(function(){_authSubmitting=false;
        state.authError="";state.authOk="Reset link sent to "+email+". Check your inbox.";
        state.authMode="login";render();
      }).catch(done);
    }else if(state.authMode==="signup"){
      var name=$("#auth-name").value.trim(),pass=$("#auth-pass").value;
      btn.textContent="Creating account…";
      auth.createUserWithEmailAndPassword(email,pass).then(function(cred){_authSubmitting=false;
        if(name&&cred.user)cred.user.updateProfile({displayName:name})
          .then(function(){_writeAuthCache(name);render()}).catch(function(){});
        state.authError="";toast("Account created. Welcome to FlutterForward.");
      }).catch(done);
    }else{
      var pass2=$("#auth-pass").value;
      btn.textContent="Logging in…";
      auth.signInWithEmailAndPassword(email,pass2).then(function(){_authSubmitting=false;
        state.authError="";toast("Logged in. Welcome back.");
      }).catch(done);
    }
  };
  var g=$("#auth-google");
  if(g)g.onclick=function(){
    if(!auth){
      g.disabled=true;
      g.querySelector("span:last-child").textContent="Connecting to Google\u2026";
      ensureFirebase(true).then(function(){
        g.disabled=false;
        g.querySelector("span:last-child").textContent="Continue with Google";
        if(auth)toast("Login is ready. Tap Continue with Google again.");
        else markAuthUnavailable();
      });
      return;
    }
    g.disabled=true;g.querySelector("span:last-child").textContent="Connecting to Google…";
    var provider=new firebase.auth.GoogleAuthProvider();
    auth.signInWithPopup(provider).then(function(){
      state.authError="";toast("Logged in with Google.");
    }).catch(function(err){
      if(err&&err.code==="auth/popup-blocked"){auth.signInWithRedirect(provider);return}
      state.authError=friendlyAuthError(err);render();
    });
  };
}

/* ---------- firebase + progress ---------- */
function saveProgress(){
  if(state.user)cacheProgressUi();
  if(!state.user||!window.firebase||!firebase.firestore)return;
  clearTimeout(saveTimer);
  var uid=state.user.uid,payload={
    lessonsDone:state.progress.lessonsDone,
    quizzesPassed:state.progress.quizzesPassed,
    quizHistory:state.progress.quizHistory,
    dailyHistory:state.progress.dailyHistory||[],
    dailyPlan:state.progress.dailyPlan||null,
    dailyQuiz:state.progress.dailyQuiz||null};
  saveTimer=setTimeout(function(){
    try{firebase.firestore().collection("userProgress").doc(uid)
      .set(Object.assign(payload,{updatedAt:Date.now()}),{merge:true})
      .catch(function(err){console.warn("Progress save failed",err)})}
    catch(err){console.warn("Progress save failed",err)}
  },600);
}
function loadProgress(uid){
  if(!window.firebase||!firebase.firestore)return;
  firebase.firestore().collection("userProgress").doc(uid).get().then(function(doc){
    var fresh=normalizeProgress(doc.exists?doc.data():null);
    var same=_progressFromCache&&
      JSON.stringify(fresh)===JSON.stringify(state.progress);
    state.progress=fresh;_progressFromCache=true;cacheProgressUi();
    /* Identical to what home already painted from cache: no rerender,
       so the dashboard animation is not cut or replayed. */
    if(!same)render();
  }).catch(function(err){console.warn("Progress load failed",err);
    if(!_progressFromCache)render()});
}
var _firebasePromise=null,_firebaseFailures=0,_firebaseRetryAt=0;
/* Backoff: after a failed load, automatic callers (bindProfile on every
   render, the 3s boot timer) must not retry at once -- that retry/render
   cycle detached the login inputs. Only an explicit user action
   (Try again / submit / Google, force=true) retries inside the cooldown
   window: 5s, 10s, 20s, 40s, then 60s max. */
function noteFirebaseFailure(){
  _firebasePromise=null;
  _firebaseFailures++;
  _firebaseRetryAt=Date.now()+Math.min(60000,5000*Math.pow(2,_firebaseFailures-1));
}
function ensureFirebase(force){
  if(auth)return Promise.resolve();
  if(_firebasePromise)return _firebasePromise;
  if(!force&&Date.now()<_firebaseRetryAt)return Promise.resolve();
  var base="https://www.gstatic.com/firebasejs/10.14.1/";
  /* All three download in parallel; async=false keeps execution in
     app -> auth -> firestore order. */
  _firebasePromise=Promise.all([
    loadScriptOrdered(base+"firebase-app-compat.js"),
    loadScriptOrdered(base+"firebase-auth-compat.js"),
    loadScriptOrdered(base+"firebase-firestore-compat.js")
  ]).then(function(){initFirebase(0)}).catch(function(){
    noteFirebaseFailure();
    markAuthUnavailable();
  });
  return _firebasePromise;
}
function initFirebase(tries){
  if(!window.firebase||!FIREBASE_CONFIG){
    if(tries<8){setTimeout(function(){initFirebase(tries+1)},250);return}
    noteFirebaseFailure();markAuthUnavailable();return;
  }
  try{
    if(!firebase.apps.length)firebase.initializeApp(FIREBASE_CONFIG);
    auth=firebase.auth();
    _firebaseFailures=0;_firebaseRetryAt=0;clearAuthUnavailable();
    auth.onAuthStateChanged(function(user){
      var wasGuest=!state.user;
      state.user=user||null;state.authReady=true;
      if(user){_authGuestConfirmed=false;_authDraft.pass="";cacheAuthUi();loadProgress(user.uid)}
      else{var _hadCache=!!_cachedAuth;_authGuestConfirmed=true;clearAuthUiCache();
        _progressFromCache=false;
        state.progress=normalizeProgress(null);
        if(_hadCache||parseRoute().name!=="home")render()}
      if(user&&wasGuest&&(location.hash||"").indexOf("#/profile")===0){
        /* stay on profile, now showing the account view */
      }
    },function(){noteFirebaseFailure();markAuthUnavailable()});
  }catch(err){
    noteFirebaseFailure();markAuthUnavailable();
  }
}

/* ---------- router ---------- */
function parseRoute(){
  var h=(location.hash||"#/home").replace(/^#\/?/,"");
  var parts=h.split("/").filter(Boolean);
  if(!parts.length)return {name:"home"};
  if(parts[0]==="lesson"&&parts.length===2)
    return {name:"lesson",arg:parseInt(parts[1],10)||0};
  if(parts[0]==="quiz"&&parts.length===2)
    return {name:"quiz",arg:parts[1]};
  if(parts[0]==="teardown"&&parts.length===2){
    var app=parts[1];
    try{app=decodeURIComponent(app)}catch(e){}
    return {name:"teardown",arg:app};
  }
  if(parts.length===1&&
     ["home","lessons","quizzes","teardowns","resources","profile"]
       .indexOf(parts[0])>=0)
    return {name:parts[0]};
  return {name:"notfound",arg:h};
}
function viewNotFound(){
  return '<div class="page-head"><h1>Page not found</h1>'+
   "<p>That page does not exist. Check the link, or start from home.</p></div>"+
   '<a class="btn" href="#/home">Go home</a> '+
   '<a class="btn btn-quiet" href="#/lessons">All lessons</a>';
}
function setPageTitle(r){
  var t="FlutterForward";
  if(r.name==="lessons")t="Lessons · FlutterForward";
  else if(r.name==="lesson"){
    var l=lessonByNum(r.arg);
    t=l?("Lesson "+l.num+": "+l.title+" · FlutterForward")
       :"Lesson not found · FlutterForward";
  }
  else if(r.name==="quizzes")t="Quizzes · FlutterForward";
  else if(r.name==="quiz"){
    if(r.arg==="daily")t="Daily quiz · FlutterForward";
    else if(quizKindValid(r.arg)){
      var ql=lessonByNum(parseInt(r.arg,10));
      t="Quiz "+r.arg+": "+ql.title+" · FlutterForward";
    }else t="Quiz not found · FlutterForward";
  }
  else if(r.name==="teardowns")t="App teardowns · FlutterForward";
  else if(r.name==="teardown")
    t=(TD_SCREENS[r.arg]?r.arg+" teardown":"Teardown not found")+
      " · FlutterForward";
  else if(r.name==="resources")t="Resources · FlutterForward";
  else if(r.name==="profile")
    t=(state.user?"Profile":"Log in")+" · FlutterForward";
  else if(r.name==="notfound")t="Page not found · FlutterForward";
  document.title=t;
}
var lastRouteKey="";
/* Navbar <-> teardown slim-bar morph: the slim bar lives inside #app
   (recreated per render), so on exit a ghost clone fades/slides out
   while the persistent centre nav links transition back in. Rapid
   route flips clear/replace the ghost and CSS transitions reverse
   from their current state, so nothing jumps or doubles. */
var _prevRouteName=null,_tdGhostTimer=null,_tdSlimInAt=0;
function tdClearGhost(){
  clearTimeout(_tdGhostTimer);_tdGhostTimer=null;
  var g=document.querySelector(".td-slim-ghost");
  if(g&&g.parentNode)g.parentNode.removeChild(g);
}
function tdSlimGhost(){
  if(reducedMotion()||window.innerWidth<=860)return;
  var slim=document.querySelector(".td-slimbar:not(.td-slim-ghost)");
  if(!slim)return;
  tdClearGhost();
  var cs=getComputedStyle(slim);
  var g=slim.cloneNode(true);
  g.classList.remove("td-slim-in");
  g.classList.add("td-slim-ghost");
  g.setAttribute("aria-hidden","true");
  /* Start exactly where the live bar is (even mid-enter-animation). */
  g.style.setProperty("--td-ghost-from",cs.opacity);
  g.style.setProperty("--td-ghost-transform",cs.transform);
  Array.prototype.forEach.call(g.querySelectorAll("[id]"),function(el){
    el.removeAttribute("id")});
  Array.prototype.forEach.call(g.querySelectorAll("a,button"),function(el){
    el.setAttribute("tabindex","-1")});
  var ot=slim.querySelector(".td-screen-tabs");
  document.body.appendChild(g);
  var gt=g.querySelector(".td-screen-tabs");
  if(ot&&gt)gt.scrollLeft=ot.scrollLeft;
  _tdGhostTimer=setTimeout(tdClearGhost,380);
}
var _histStack=[],_histIdx=-1,_scrollByRoute={},_historyNav=false;
try{history.scrollRestoration="manual"}catch(e){}
function routeKeyOf(r){return r.name+"/"+(r.arg||"")}
function render(){
  var r=parseRoute(),key=routeKeyOf(r);
  var routeChanged=(key!==lastRouteKey);
  if(_histIdx<0){_histStack=[key];_histIdx=0}
  _prevProgress=Array.prototype.map.call(document.querySelectorAll(
    ".progress-fill,.c-fill,.banner-fill"),function(f){return f.style.width});
  if(routeChanged){
    if(r.name==="lesson")state.lessonPage=0;
    if(r.name!=="quiz")state.quiz=null;
    if(r.name!=="lesson")_book.openNum=0; /* B1: reopening a lesson resumes saved page */
    lastRouteKey=key;
  }
  renderNav(r.name);
  setPageTitle(r);
  var html="";
  if(r.name==="home")html=viewHome();
  else if(r.name==="lessons")html=viewLessons();
  else if(r.name==="lesson")html=viewLesson(r.arg);
  else if(r.name==="quizzes")html=viewQuizzes();
  else if(r.name==="quiz")html=viewQuiz(r.arg);
  else if(r.name==="teardowns")html=viewTeardowns();
  else if(r.name==="teardown")html=viewTeardown(r.arg);
  else if(r.name==="resources")html=viewResources();
  else if(r.name==="profile")html=viewProfile();
  else html=viewNotFound();
  var appEl=$("#app");
  var isTd=html.indexOf("td-detail")>=0;
  var wasTd=!!document.querySelector(".td-detail");
  var enteringTd=isTd&&!wasTd&&_prevRouteName!==null;
  var ghostFrom=null;
  if(enteringTd){
    var oldGhost=document.querySelector(".td-slim-ghost");
    if(oldGhost)ghostFrom=getComputedStyle(oldGhost).opacity;
    tdClearGhost();
  }else if(!isTd&&wasTd){
    tdSlimGhost();
  }
  if(isTd&&_prevRouteName===null){
    /* Direct load on a teardown: settled state instantly, no morph
       replay behind the font gate. */
    document.documentElement.classList.add("ff-td-instant");
    setTimeout(function(){
      document.documentElement.classList.remove("ff-td-instant")},450);
  }
  /* Back/forward: no stagger replay; new forward route keeps it. */
  appEl.classList.toggle("page-enter",routeChanged&&!_historyNav);
  if(_historyNav)_animCardsNext=false;
  var _authFocus=captureAuthDraft();
  /* Snapshot any pill glider caught mid-slide so a same-route async
     re-render continues the slide on the recreated group instead of
     snapping it to the target. Route changes start fresh. */
  _pillSnapshot={};
  if(!routeChanged&&!reducedMotion()){
    Array.prototype.forEach.call(document.querySelectorAll(
      ".filter-row,.lang-toggle,.td-screen-tabs"),function(group){
      var gl=group.querySelector(".pill-glider"),
          ac=group.querySelector(".active");
      if(!gl||!ac)return;
      var gr=gl.getBoundingClientRect(),ar=ac.getBoundingClientRect();
      if(Math.abs(gr.left-ar.left)>2||Math.abs(gr.width-ar.width)>2)
        _pillSnapshot[pillGroupKind(group)]={
          text:ac.textContent.trim(),x:gr.left,y:gr.top,
          w:gr.width,h:gr.height,t:Date.now(),scroll:group.scrollLeft};
    });
  }
  appEl.innerHTML=html;
  if(r.name==="home")bindGuestHome();
  if(r.name==="lesson")bindLesson(r.arg);
    if(r.name==="quiz")bindQuiz(r.arg);
  if(r.name==="teardowns"||r.name==="teardown")bindTeardowns();
  if(r.name==="resources")bindResources();
  if(r.name==="profile"){bindProfile();restoreAuthDraft(_authFocus)}
  Array.prototype.forEach.call(document.querySelectorAll(
    ".filter-btn,.td-tab-btn,[data-lang],[data-quiz-lang]"),function(b){
      b.setAttribute("aria-pressed",b.classList.contains("active")?"true":"false")});
  if(enteringTd)_tdSlimInAt=Date.now();
  if(isTd&&(enteringTd||(wasTd&&Date.now()-_tdSlimInAt<400))){
    /* Re-apply on the lazy-data re-render too, resumed at the same
       point, so the bar does not pop to full opacity mid-enter. */
    var slimBar=document.querySelector(".td-slimbar");
    if(slimBar){
      if(ghostFrom!==null)
        slimBar.style.setProperty("--td-slim-from",ghostFrom);
      if(!enteringTd)
        slimBar.style.animationDelay=(30-(Date.now()-_tdSlimInAt))+"ms";
      slimBar.classList.add("td-slim-in");
    }
  }
  var navEl=$("#nav-links");
  if(navEl){
    if(isTd)navEl.setAttribute("inert","");
    else navEl.removeAttribute("inert");
  }
  var dashDataArrived=r.name==="home"&&_dashSkeletonShown&&!!state.user;
  if(r.name==="home"&&state.user)_dashSkeletonShown=false;
  _prevRouteName=r.name;
  enhanceMotion(routeChanged&&!_historyNav,routeChanged||dashDataArrived);
}
window.addEventListener("hashchange",function(){
  var key=routeKeyOf(parseRoute());
  if(lastRouteKey)_scrollByRoute[lastRouteKey]=window.scrollY;
  _historyNav=false;
  if(_histIdx>0&&_histStack[_histIdx-1]===key){_histIdx--;_historyNav=true}
  else if(_histIdx<_histStack.length-1&&_histStack[_histIdx+1]===key){
    _histIdx++;_historyNav=true}
  else if(_histStack[_histIdx]!==key){
    _histStack=_histStack.slice(0,_histIdx+1);_histStack.push(key);
    _histIdx=_histStack.length-1}
  render();
  var y=_historyNav?(_scrollByRoute[key]||0):0;
  window.scrollTo({top:y,behavior:"instant"});
  _historyNav=false;
});
applyTheme();
render();
/* Known account (cached login) or profile: Firebase starts now, in
   parallel with first paint -- home data must not wait out a timer.
   Pure guest: idle time, it only confirms there is no session. */
if(_cachedAuth||parseRoute().name==="profile")ensureFirebase();
else if(window.requestIdleCallback)
  requestIdleCallback(function(){ensureFirebase()},{timeout:2500});
else setTimeout(ensureFirebase,1200);
