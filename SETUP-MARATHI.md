# Cognier Technology Portal – Step-by-step Setup (मराठी)

तुला कोड लिहायचा नाही. फक्त खालील स्टेप्स करायच्या आहेत.

## भाग A – Google Sheet तयार कर
1. https://sheets.google.com उघड.
2. Blank spreadsheet निवड.
3. नाव ठेव: `Cognier English Portal Registrations`.
4. वरच्या मेनूमधून Extensions → Apps Script उघड.
5. Apps Script मध्ये आधीचा code पूर्ण Delete कर.
6. या ZIP मधील `google-apps-script/Code.gs` फाइल उघडून पूर्ण code Copy कर आणि Apps Script मध्ये Paste कर.
7. Save (Ctrl+S) कर.
8. वर Deploy → New deployment निवड.
9. Type मध्ये Web app निवड.
10. Execute as: Me निवड.
11. Who has access: Anyone निवड.
12. Deploy कर. Google permissions मागेल; तुझ्या `cogniertechgad@gmail.com` account ने Review permissions करून Allow कर.
13. Web app URL Copy करून ठेव. तो `https://script.google.com/macros/s/.../exec` असा दिसेल.

## भाग B – Website मध्ये Google URL जोड
1. या ZIP मधील `app.js` फाइल उघड.
2. पहिल्या ओळीला `PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` दिसेल.
3. त्या जागी तुझा Web app URL Paste कर. अवतरणचिन्हे (quotes) काढू नकोस.
4. File Save कर.

## भाग C – GitHub वर Website मोफत Publish कर
1. https://github.com उघड आणि account तयार कर / login कर.
2. New repository तयार कर.
3. Repository नाव `cognier-english-challenge` ठेव.
4. Public निवड आणि Create repository कर.
5. या ZIP मधील सर्व files आणि `assets` folder upload कर. ZIP file स्वतः upload करू नकोस; आधी Extract करून आतल्या files upload कर.
6. Commit changes कर.
7. Repository → Settings → Pages उघड.
8. Build and deployment मध्ये Deploy from a branch निवड.
9. Branch: `main`, Folder: `/ (root)` निवडून Save कर.
10. काही मिनिटांनी GitHub Pages URL तयार होईल. तो विद्यार्थ्यांना पाठव.

## भाग D – स्वतः चाचणी कर
1. Website स्वतःच्या फोनवर उघड.
2. Test नाव आणि स्वतःचा WhatsApp number टाक.
3. Registration नंतर Google Sheet मध्ये नोंद आली का पाहा.
4. `cogniertechgad@gmail.com` वर email आला का पाहा.
5. Day 1 उघडून Notes लिही, Record Voice कर, Mark Completed कर.
6. Browser बंद करून पुन्हा उघड. Notes, progress आणि voice recording टिकले आहेत का पाहा.
7. Admin वर क्लिक करून Student Count तपास.

## लक्षात ठेव
- Apps Script मध्ये code बदलल्यावर Deploy → Manage deployments → Edit → New version → Deploy कर.
- `app.js` बदलल्यास GitHub वर ती फाइल पुन्हा upload/replace कर.
- विद्यार्थी browser data clear केल्यास local notes आणि recordings जाऊ शकतात.
- Device ID आधारित count अंदाजे unique browser/device count आहे; तो प्रत्येक वेळी वेगळा माणूस असेलच याची हमी नाही.
- Student name आणि phone Google Sheet मध्ये जातात. Registration consent स्पष्ट ठेवा आणि Sheet कोणासोबतही सार्वजनिक share करू नकोस.
- GitHub repository public असेल, पण त्यात student data, passwords किंवा API secrets कधीही ठेवू नकोस.
