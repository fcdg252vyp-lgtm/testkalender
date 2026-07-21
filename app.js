const monthNames = ["Jänner","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
const monthColors = ["#607d54","#607d54","#607d54","#8a5e85","#8a5e85","#8a5e85","#c96f55","#c96f55","#c96f55","#3e7492","#3e7492","#3e7492"];
const dayNames = ["So","Mo","Di","Mi","Do","Fr","Sa"];
const initialProjects = [{"id":"pdf-2026-001","title":"JB FHtech","short":"JB FHtech","color":"#00814d","start":"2026-01-01","end":"2026-01-30","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"JB FHtech","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-004","title":"Green","short":"Green","color":"#087ca5","start":"2026-01-26","end":"2026-01-30","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"Green","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-002","title":"IM","short":"IM","color":"#087ca5","start":"2026-01-26","end":"2026-01-30","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"IM","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-003","title":"TLC","short":"TLC","color":"#087ca5","start":"2026-01-26","end":"2026-01-30","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"TLC","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-005","title":"WN","short":"WN","color":"#31598a","start":"2026-02-02","end":"2026-02-06","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"WN","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-008","title":"proPellets","short":"proPellets","color":"#ad168d","start":"2026-02-02","end":"2026-02-13","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"proPellets","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-007","title":"Sonderausgabe SOLID-HLK","short":"SOLID-HLK","color":"#008cc7","start":"2026-02-03","end":"2026-02-10","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"SOLID-HLK","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-006","title":"MZW","short":"MZW","color":"#f06f19","start":"2026-02-04","end":"2026-02-13","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"MZW","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-009","title":"TGA","short":"TGA","color":"#c62626","start":"2026-02-09","end":"2026-02-16","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"TGA","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-010","title":"INS","short":"INS","color":"#f2b600","start":"2026-02-11","end":"2026-02-18","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"INS","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-011","title":"DIS","short":"DIS","color":"#b51d1d","start":"2026-02-16","end":"2026-02-20","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"DIS","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-013","title":"FIW","short":"FIW","color":"#1086a5","start":"2026-02-16","end":"2026-02-26","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"FIW","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-012","title":"EP","short":"EP","color":"#009443","start":"2026-02-17","end":"2026-02-27","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"EP","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-014","title":"TRA","short":"TRA","color":"#00a1df","start":"2026-02-18","end":"2026-02-27","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"TRA","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-019","title":"Defence","short":"Defence","color":"#006b91","start":"2026-02-23","end":"2026-02-27","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"Defence","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-015","title":"Industriemagazin + Steiermark Report","short":"IM + Stmk.","color":"#087ca5","start":"2026-02-23","end":"2026-02-27","notes":"Mit dem zugehörigen Bundesland-Report aus dem Originalkalender gekoppelt","status":"geplant","owner":"","category":"IM + Stmk.","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-017","title":"SOL","short":"SOL","color":"#9b1d1d","start":"2026-02-23","end":"2026-02-27","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"SOL","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-018","title":"AS","short":"AS","color":"#007f9f","start":"2026-02-24","end":"2026-03-05","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"AS","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-020","title":"WN","short":"WN","color":"#31598a","start":"2026-03-02","end":"2026-03-06","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"WN","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-022","title":"Nachhaltigkeitsbericht FH Technikum","short":"Nachhaltigkeitsbericht FH Technikum","color":"#007b3d","start":"2026-03-02","end":"2026-03-31","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"Nachhaltigkeitsbericht FH Technikum","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-024","title":"WMW","short":"WMW","color":"#31598a","start":"2026-03-16","end":"2026-03-20","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"WMW","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-026","title":"ROADBOOK","short":"ROADBOOK","color":"#00a4dc","start":"2026-03-16","end":"2026-03-31","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"ROADBOOK","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-023","title":"TGA","short":"TGA","color":"#c62626","start":"2026-03-17","end":"2026-03-26","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"TGA","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-025","title":"FIW","short":"FIW","color":"#1086a5","start":"2026-03-20","end":"2026-04-01","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"FIW","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-027","title":"Industriemagazin + Wien Report","short":"IM + Wien","color":"#087ca5","start":"2026-03-23","end":"2026-03-27","notes":"Mit dem zugehörigen Bundesland-Report aus dem Originalkalender gekoppelt","status":"geplant","owner":"","category":"IM + Wien","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-029","title":"factoryautomation","short":"factoryautomation","color":"#006f9d","start":"2026-03-23","end":"2026-03-27","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"factoryautomation","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-030","title":"AS","short":"AS","color":"#007f9f","start":"2026-03-25","end":"2026-04-02","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"AS","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-031","title":"TiK-Tagungsmagazin","short":"TiK-Tagungsmagazin","color":"#c62626","start":"2026-03-30","end":"2026-04-12","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"TiK-Tagungsmagazin","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-032","title":"UW","short":"UW","color":"#f06f19","start":"2026-03-30","end":"2026-04-13","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"UW","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-039","title":"SOL","short":"SOL","color":"#9b1d1d","start":"2026-04-07","end":"2026-04-10","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"SOL","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-038","title":"Sonderausgabe SOLID-HLK","short":"SOLID-HLK","color":"#008cc7","start":"2026-04-07","end":"2026-04-10","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"SOLID-HLK","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-037","title":"TRA","short":"TRA","color":"#00a1df","start":"2026-04-07","end":"2026-04-15","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"TRA","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-044","title":"FMTI-Broschüre","short":"FMTI-Broschüre","color":"#e3b10d","start":"2026-04-13","end":"2026-04-17","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"FMTI-Broschüre","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-042","title":"WN","short":"WN","color":"#31598a","start":"2026-04-13","end":"2026-04-20","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"WN","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-045","title":"PhI","short":"PhI","color":"#b7539e","start":"2026-04-13","end":"2026-04-24","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"PhI","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-043","title":"Str/Forschungsbericht","short":"Str/Forschungsbericht","color":"#9bd5ca","start":"2026-04-13","end":"2026-04-24","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"Str/Forschungsbericht","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-041","title":"EP","short":"EP","color":"#009443","start":"2026-04-15","end":"2026-04-24","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"EP","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-040","title":"TGA","short":"TGA","color":"#c62626","start":"2026-04-15","end":"2026-04-24","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"TGA","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-048","title":"Green","short":"Green","color":"#087ca5","start":"2026-04-27","end":"2026-04-30","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"Green","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-046","title":"Industriemagazin + Salzburg Report","short":"IM + Salzburg","color":"#087ca5","start":"2026-04-27","end":"2026-04-30","notes":"Mit dem zugehörigen Bundesland-Report aus dem Originalkalender gekoppelt","status":"geplant","owner":"","category":"IM + Salzburg","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-049","title":"VNL","short":"VNL","color":"#4c4b7d","start":"2026-04-27","end":"2026-04-30","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"VNL","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-052","title":"DIS","short":"DIS","color":"#b51d1d","start":"2026-05-04","end":"2026-05-08","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"DIS","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-051","title":"SOL","short":"SOL","color":"#9b1d1d","start":"2026-05-04","end":"2026-05-08","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"SOL","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-050","title":"WN","short":"WN","color":"#31598a","start":"2026-05-04","end":"2026-05-08","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"WN","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-053","title":"UW","short":"UW","color":"#f06f19","start":"2026-05-11","end":"2026-05-22","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"UW","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-054","title":"TGA","short":"TGA","color":"#c62626","start":"2026-05-13","end":"2026-05-22","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"TGA","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-055","title":"TGA-Sonderproduktion","short":"TGA","color":"#c62626","start":"2026-05-13","end":"2026-05-22","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"TGA","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-057","title":"ASP","short":"ASP","color":"#7567a7","start":"2026-05-18","end":"2026-05-29","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"ASP","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-056","title":"AS","short":"AS","color":"#007f9f","start":"2026-05-19","end":"2026-05-28","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"AS","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-058","title":"Industriemagazin + Niederösterreich Report","short":"IM + NÖ","color":"#087ca5","start":"2026-05-26","end":"2026-05-29","notes":"Mit dem zugehörigen Bundesland-Report aus dem Originalkalender gekoppelt","status":"geplant","owner":"","category":"IM + NÖ","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-064","title":"ASP","short":"ASP","color":"#7567a7","start":"2026-06-01","end":"2026-06-03","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"ASP","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-061","title":"SOL","short":"SOL","color":"#9b1d1d","start":"2026-06-01","end":"2026-06-05","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"SOL","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-060","title":"WN","short":"WN","color":"#31598a","start":"2026-06-01","end":"2026-06-05","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"WN","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-062","title":"FIW","short":"FIW","color":"#1086a5","start":"2026-06-01","end":"2026-06-09","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"FIW","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-063","title":"TRA","short":"TRA","color":"#00a1df","start":"2026-06-01","end":"2026-06-09","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"TRA","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-066","title":"Str/Forschungsbericht","short":"Str/Forschungsbericht","color":"#9bd5ca","start":"2026-06-08","end":"2026-06-11","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"Str/Forschungsbericht","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-065","title":"IK 26 Tagungsmagazin","short":"IK 26","color":"#1686a0","start":"2026-06-08","end":"2026-06-12","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"IK 26","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-067","title":"INS","short":"INS","color":"#f2b600","start":"2026-06-10","end":"2026-06-17","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"INS","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-070","title":"WMW","short":"WMW","color":"#31598a","start":"2026-06-15","end":"2026-06-19","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"WMW","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-069","title":"SPV","short":"SPV","color":"#e77812","start":"2026-06-15","end":"2026-06-24","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"SPV","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-068","title":"TGA","short":"TGA","color":"#c62626","start":"2026-06-15","end":"2026-06-24","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"TGA","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-072","title":"Defence","short":"Defence","color":"#006b91","start":"2026-06-22","end":"2026-06-26","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"Defence","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-071","title":"Industriemagazin + Vorarlberg Report","short":"IM + Vorarlberg","color":"#087ca5","start":"2026-06-22","end":"2026-06-26","notes":"Mit dem zugehörigen Bundesland-Report aus dem Originalkalender gekoppelt","status":"geplant","owner":"","category":"IM + Vorarlberg","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-073","title":"factoryautomation","short":"factoryautomation","color":"#006f9d","start":"2026-06-22","end":"2026-06-26","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"factoryautomation","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-077","title":"Sonderausgabe SOLID-HLK","short":"SOLID-HLK","color":"#008cc7","start":"2026-06-29","end":"2026-06-30","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"SOLID-HLK","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-078","title":"EP","short":"EP","color":"#009443","start":"2026-06-29","end":"2026-07-03","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"EP","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-076","title":"SOL","short":"SOL","color":"#9b1d1d","start":"2026-06-29","end":"2026-07-03","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"SOL","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-075","title":"WN","short":"WN","color":"#31598a","start":"2026-06-29","end":"2026-07-03","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"WN","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-081","title":"HLK","short":"HLK","color":"#008cc7","start":"2026-07-01","end":"2026-07-03","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"HLK","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-083","title":"TachoEASY","short":"TachoEASY","color":"#1686a0","start":"2026-08-10","end":"2026-08-20","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"TachoEASY","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-084","title":"FIW","short":"FIW","color":"#1086a5","start":"2026-08-14","end":"2026-08-24","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"FIW","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-085","title":"TRA","short":"TRA","color":"#00a1df","start":"2026-08-14","end":"2026-08-24","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"TRA","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-086","title":"AS","short":"AS","color":"#007f9f","start":"2026-08-18","end":"2026-08-27","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"AS","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-087","title":"Industriemagazin + Oberösterreich Report","short":"IM + OÖ","color":"#087ca5","start":"2026-08-24","end":"2026-08-28","notes":"Mit dem zugehörigen Bundesland-Report aus dem Originalkalender gekoppelt","status":"geplant","owner":"","category":"IM + OÖ","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-089","title":"WN","short":"WN","color":"#31598a","start":"2026-08-31","end":"2026-09-04","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"WN","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-091","title":"ÖVIA","short":"ÖVIA","color":"#a3a73a","start":"2026-09-01","end":"2026-09-18","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"ÖVIA","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-092","title":"SOL","short":"SOL","color":"#9b1d1d","start":"2026-09-07","end":"2026-09-11","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"SOL","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-093","title":"Sonderausgabe SOLID-HLK","short":"SOLID-HLK","color":"#008cc7","start":"2026-09-07","end":"2026-09-11","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"SOLID-HLK","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-094","title":"proPellets","short":"proPellets","color":"#ad168d","start":"2026-09-07","end":"2026-09-18","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"proPellets","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-095","title":"DIS","short":"DIS","color":"#b51d1d","start":"2026-09-14","end":"2026-09-18","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"DIS","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-097","title":"EP","short":"EP","color":"#009443","start":"2026-09-16","end":"2026-09-22","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"EP","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-096","title":"TGA","short":"TGA","color":"#c62626","start":"2026-09-16","end":"2026-09-25","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"TGA","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-098","title":"BIM-Tagungsmagazin","short":"BIM-Tagungsmagazin","color":"#a33428","start":"2026-09-21","end":"2026-09-24","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"BIM-Tagungsmagazin","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-099","title":"WMW","short":"WMW","color":"#31598a","start":"2026-09-21","end":"2026-09-25","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"WMW","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-100","title":"WN","short":"WN","color":"#31598a","start":"2026-09-23","end":"2026-09-30","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"WN","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-102","title":"factoryautomation","short":"factoryautomation","color":"#006f9d","start":"2026-09-28","end":"2026-09-30","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"factoryautomation","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-105","title":"Green","short":"Green","color":"#087ca5","start":"2026-09-28","end":"2026-10-02","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"Green","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-101","title":"Industriemagazin + Tirol Report","short":"IM + Tirol","color":"#087ca5","start":"2026-09-28","end":"2026-10-02","notes":"Mit dem zugehörigen Bundesland-Report aus dem Originalkalender gekoppelt","status":"geplant","owner":"","category":"IM + Tirol","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-103","title":"Roll on","short":"Roll on","color":"#087ca5","start":"2026-09-28","end":"2026-10-02","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"Roll on","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-106","title":"PhI","short":"PhI","color":"#b7539e","start":"2026-09-28","end":"2026-10-09","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"PhI","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-113","title":"TRA","short":"TRA","color":"#00a1df","start":"2026-10-05","end":"2026-10-14","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"TRA","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-114","title":"INS","short":"INS","color":"#f2b600","start":"2026-10-07","end":"2026-10-14","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"INS","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-115","title":"HLK","short":"HLK","color":"#008cc7","start":"2026-10-12","end":"2026-10-16","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"HLK","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-117","title":"SOL","short":"SOL","color":"#9b1d1d","start":"2026-10-12","end":"2026-10-16","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"SOL","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-118","title":"STAHLBAU","short":"STAHLBAU","color":"#1686a0","start":"2026-10-12","end":"2026-10-16","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"STAHLBAU","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-116","title":"FIW","short":"FIW","color":"#1086a5","start":"2026-10-12","end":"2026-10-22","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"FIW","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-119","title":"TGA","short":"TGA","color":"#c62626","start":"2026-10-14","end":"2026-10-23","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"TGA","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-120","title":"AS","short":"AS","color":"#007f9f","start":"2026-10-19","end":"2026-10-27","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"AS","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-121","title":"NH- & Jahresbericht FH Technikum","short":"Nachhaltigkeitsbericht FH Technikum","color":"#007b3d","start":"2026-10-19","end":"2026-10-30","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"Nachhaltigkeitsbericht FH Technikum","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-125","title":"Defence","short":"Defence","color":"#006b91","start":"2026-10-27","end":"2026-10-30","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"Defence","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-122","title":"Industriemagazin + Kärnten Report","short":"IM + Kärnten","color":"#087ca5","start":"2026-10-27","end":"2026-10-30","notes":"Mit dem zugehörigen Bundesland-Report aus dem Originalkalender gekoppelt","status":"geplant","owner":"","category":"IM + Kärnten","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-124","title":"Mobility","short":"Mobility","color":"#087ca5","start":"2026-10-27","end":"2026-10-30","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"Mobility","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-139","title":"NH- & Jahresbericht FH Technikum","short":"Nachhaltigkeitsbericht FH Technikum","color":"#007b3d","start":"2026-11-01","end":"2026-11-27","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"Nachhaltigkeitsbericht FH Technikum","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-126","title":"WN","short":"WN","color":"#31598a","start":"2026-11-02","end":"2026-11-06","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"WN","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-127","title":"DIS","short":"DIS","color":"#b51d1d","start":"2026-11-09","end":"2026-11-13","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"DIS","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-128","title":"UW","short":"UW","color":"#f06f19","start":"2026-11-09","end":"2026-11-20","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"UW","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-129","title":"TGA Planerjahrbuch","short":"TGA Planerjahrbuch","color":"#ef7355","start":"2026-11-12","end":"2026-11-30","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"TGA Planerjahrbuch","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-132","title":"Brandschutz Report","short":"BS","color":"#4d877b","start":"2026-11-16","end":"2026-11-24","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"BS","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-130","title":"TGA","short":"TGA","color":"#c62626","start":"2026-11-16","end":"2026-11-24","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"TGA","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-131","title":"EP","short":"EP","color":"#009443","start":"2026-11-17","end":"2026-11-24","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"EP","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-138","title":"HLK","short":"HLK","color":"#008cc7","start":"2026-11-23","end":"2026-11-27","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"HLK","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-133","title":"IM","short":"IM","color":"#087ca5","start":"2026-11-23","end":"2026-11-27","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"IM","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-136","title":"SOL","short":"SOL","color":"#9b1d1d","start":"2026-11-23","end":"2026-11-27","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"SOL","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-137","title":"Transformation Guide","short":"Transformation Guide","color":"#006f9d","start":"2026-11-23","end":"2026-11-27","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"Transformation Guide","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-134","title":"FIW","short":"FIW","color":"#1086a5","start":"2026-11-23","end":"2026-12-03","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"FIW","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-135","title":"Flottenguide","short":"Flottenguide","color":"#e4007f","start":"2026-11-23","end":"2026-12-03","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"Flottenguide","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-140","title":"WMW","short":"WMW","color":"#31598a","start":"2026-11-23","end":"2026-12-04","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"WMW","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-141","title":"WN","short":"WN","color":"#31598a","start":"2026-12-01","end":"2026-12-04","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"WN","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-146","title":"AS","short":"AS","color":"#007f9f","start":"2026-12-01","end":"2026-12-10","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"AS","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-145","title":"TRA","short":"TRA","color":"#00a1df","start":"2026-12-01","end":"2026-12-14","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"TRA","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-144","title":"Transportguide","short":"Transportguide","color":"#e4007f","start":"2026-12-01","end":"2026-12-14","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"Transportguide","updated_at":"2026-01-01T00:00:00.000Z"},{"id":"pdf-2026-148","title":"UW","short":"UW","color":"#f06f19","start":"2026-12-07","end":"2026-12-18","notes":"Aus dem Projektkalender-PDF übernommen","status":"geplant","owner":"","category":"UW","updated_at":"2026-01-01T00:00:00.000Z"}];
const STORAGE_KEY = "grafikkalender-team-v2-originalabgleich";
const config = window.GRAFIKKALENDER_CONFIG || {};

const ui = {
  calendar: document.getElementById("calendar"),
  year: document.getElementById("yearSelect"),
  projectLegend: document.getElementById("projectLegend"),
  selectAllProjects: document.getElementById("selectAllProjectsBtn"),
  selectNoProjects: document.getElementById("selectNoProjectsBtn"),
  add: document.getElementById("addBtn"),
  undo: document.getElementById("undoBtn"),
  sync: document.getElementById("syncState"),
  drawer: document.getElementById("drawer"),
  backdrop: document.getElementById("drawerBackdrop"),
  close: document.getElementById("closeDrawerBtn"),
  form: document.getElementById("projectForm"),
  drawerTitle: document.getElementById("drawerTitle"),
  delete: document.getElementById("deleteBtn"),
  cancel: document.getElementById("cancelBtn"),
  toast: document.getElementById("toast")
};

const fields = {
  id: document.getElementById("projectId"),
  title: document.getElementById("projectTitle"),
  short: document.getElementById("projectShort"),
  color: document.getElementById("projectColor"),
  start: document.getElementById("projectStart"),
  end: document.getElementById("projectEnd"),
  status: document.getElementById("projectStatus"),
  owner: document.getElementById("projectOwner"),
  category: document.getElementById("projectCategory"),
  notes: document.getElementById("projectNotes")
};

let projects = [];
let selectedYear = 2026;
let history = [];
let draggedProjectId = null;
let supabaseClient = null;
let realtimeChannel = null;
let selectedProjectTypes = new Set();

boot();

async function boot() {
  setupYears();
  setupEvents();
  await initStorage();
  render();
}

function setupYears() {
  for (let y = 2024; y <= 2032; y++) {
    const option = document.createElement("option");
    option.value = y;
    option.textContent = y;
    ui.year.appendChild(option);
  }
  ui.year.value = selectedYear;
}

async function initStorage() {
  if (config.supabaseUrl && config.supabaseAnonKey && window.supabase) {
    try {
      supabaseClient = window.supabase.createClient(config.supabaseUrl, config.supabaseAnonKey);
      await loadFromSupabase();
      realtimeChannel = supabaseClient
        .channel("projects-live")
        .on("postgres_changes", { event: "*", schema: "public", table: config.tableName || "projects" }, async () => {
          await loadFromSupabase(false);
          render();
          showToast("Kalender wurde aktualisiert.");
        })
        .subscribe();
      setSyncState("Team-Synchronisierung aktiv", "online");
      return;
    } catch (error) {
      console.error(error);
      setSyncState("Cloud nicht erreichbar, lokale Speicherung", "error");
    }
  }

  const saved = localStorage.getItem(STORAGE_KEY);
  projects = saved ? JSON.parse(saved) : structuredClone(initialProjects);
  setSyncState("Lokal gespeichert");
}

async function loadFromSupabase(seedIfEmpty = true) {
  const table = config.tableName || "projects";
  const { data, error } = await supabaseClient.from(table).select("*").order("start_date");
  if (error) throw error;

  if ((!data || data.length === 0) && seedIfEmpty) {
    const seed = initialProjects.map(toDatabaseRow);
    const { error: insertError } = await supabaseClient.from(table).insert(seed);
    if (insertError) throw insertError;
    projects = structuredClone(initialProjects);
  } else {
    projects = (data || []).map(fromDatabaseRow);
  }
}

function setupEvents() {
  ui.year.addEventListener("change", () => { selectedYear = Number(ui.year.value); render(); });
  ui.selectAllProjects.addEventListener("click", () => {
    selectedProjectTypes.clear();
    render();
  });
  ui.selectNoProjects.addEventListener("click", () => {
    selectedProjectTypes = new Set(["__NONE__"]);
    render();
  });
ui.add.addEventListener("click", () => openNew());
  ui.undo.addEventListener("click", undo);
  ui.close.addEventListener("click", closeDrawer);
  ui.cancel.addEventListener("click", closeDrawer);
  ui.backdrop.addEventListener("click", closeDrawer);
  ui.form.addEventListener("submit", saveForm);
  ui.delete.addEventListener("click", deleteCurrent);
document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeDrawer();
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "z") {
      event.preventDefault();
      undo();
    }
  });
}

function render() {
  renderProjectLegend();
  ui.calendar.innerHTML = "";
  const holidays = getAustrianHolidays(selectedYear);
  const visible = filteredProjects();

  monthNames.forEach((name, monthIndex) => {
    const days = new Date(selectedYear, monthIndex + 1, 0).getDate();
    const month = document.createElement("article");
    month.className = "month";

    const heading = document.createElement("h2");
    heading.className = "month-title";
    heading.style.background = monthColors[monthIndex];
    heading.textContent = name;
    month.appendChild(heading);

    const grid = document.createElement("div");
    grid.className = "month-grid";

    for (let day = 1; day <= days; day++) {
      const date = new Date(selectedYear, monthIndex, day);
      const key = isoDate(date);
      const row = document.createElement("div");
      row.className = "day";
      row.dataset.date = key;
      if ([0,6].includes(date.getDay())) row.classList.add("weekend");
      if (holidays[key]) row.classList.add("holiday");

      const number = document.createElement("span");
      number.className = "day-number";
      number.innerHTML = `${day}<span class="day-name">${dayNames[date.getDay()]}</span>`;
      row.appendChild(number);

      if (holidays[key]) {
        const holiday = document.createElement("span");
        holiday.className = "holiday-name";
        holiday.textContent = holidays[key];
        row.appendChild(holiday);
      }

      row.addEventListener("dblclick", () => openNew(key));
      row.addEventListener("dragover", event => {
        if (!draggedProjectId) return;
        event.preventDefault();
        row.classList.add("drop-target");
      });
      row.addEventListener("dragleave", () => row.classList.remove("drop-target"));
      row.addEventListener("drop", event => {
        event.preventDefault();
        row.classList.remove("drop-target");
        moveProjectToDate(draggedProjectId, key);
        draggedProjectId = null;
      });

      grid.appendChild(row);
    }

    const layer = document.createElement("div");
    layer.className = "month-project-layer";
    const monthStart = `${selectedYear}-${String(monthIndex + 1).padStart(2,"0")}-01`;
    const monthEnd = `${selectedYear}-${String(monthIndex + 1).padStart(2,"0")}-${String(days).padStart(2,"0")}`;

    const segments = visible
      .filter(p => p.end >= monthStart && p.start <= monthEnd)
      .map(p => {
        const visibleStart = p.start < monthStart ? monthStart : p.start;
        const visibleEnd = p.end > monthEnd ? monthEnd : p.end;
        return {
          ...p,
          startDay: parseDate(visibleStart).getDate(),
          endDay: parseDate(visibleEnd).getDate()
        };
      })
      .sort((a,b) => a.startDay - b.startDay || b.endDay - a.endDay || a.title.localeCompare(b.title));

    assignLanes(segments);
    const laneCount = Math.max(1, ...segments.map(s => s.lane + 1));
    const monthWidth = Math.max(180, 44 + laneCount * 112);
    month.style.width = `${monthWidth}px`;

    segments.forEach(segment => {
      const duration = segment.endDay - segment.startDay + 1;
      const block = document.createElement("button");
      block.type = "button";
      block.draggable = true;
      block.className = "project-block";
      if (duration <= 3) block.classList.add("tiny");
      else if (duration <= 6) block.classList.add("compact");

      block.style.setProperty("--project-color", segment.color || "#1686a0");
      block.style.setProperty("--start-day", segment.startDay);
      block.style.setProperty("--duration-days", duration);
      block.style.setProperty("--lane", segment.lane);
      block.title = `${segment.title}\n${formatDate(segment.start)} bis ${formatDate(segment.end)}`;

      block.innerHTML = `
        <i class="status-mark ${escapeHtml(segment.status || "geplant")}"></i>
        <strong>${escapeHtml(segment.short || segment.title)}</strong>
        <span class="project-dates">${escapeHtml(shortDateRange(segment.start, segment.end))}</span>
        <small>${escapeHtml(segment.title)}</small>
        <span class="resize-handle" aria-label="Projektende verändern"></span>
      `;

      block.addEventListener("click", event => {
        if (event.target.classList.contains("resize-handle")) return;
        openEdit(segment.id);
      });
      block.addEventListener("dragstart", event => {
        draggedProjectId = segment.id;
        block.classList.add("dragging");
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", segment.id);
      });
      block.addEventListener("dragend", () => {
        draggedProjectId = null;
        block.classList.remove("dragging");
        document.querySelectorAll(".drop-target").forEach(el => el.classList.remove("drop-target"));
      });

      const handle = block.querySelector(".resize-handle");
      handle.addEventListener("pointerdown", event => beginResize(event, segment.id));
      layer.appendChild(block);
    });

    grid.appendChild(layer);
    month.appendChild(grid);
    ui.calendar.appendChild(month);
  });
}

function shortDateRange(start, end) {
  const a = parseDate(start);
  const b = parseDate(end);
  const left = `${a.getDate()}.${a.getMonth() + 1}.`;
  const right = `${b.getDate()}.${b.getMonth() + 1}.`;
  return `${left} – ${right}`;
}

function projectType(project) {
  return (project.short || project.title || "Ohne Bezeichnung").trim();
}

function getProjectTypes() {
  const map = new Map();
  projects.forEach(project => {
    const name = projectType(project);
    if (!map.has(name)) map.set(name, project.color || "#1686a0");
  });
  return [...map.entries()].sort((a, b) => a[0].localeCompare(b[0], "de"));
}

function countLogicalProjects(typeName) {
  // The PDF source sometimes splits one project into two records at a month boundary.
  // Count those directly adjoining segments as one logical project.
  const matching = projects
    .filter(project => projectType(project) === typeName)
    .map(project => ({ start: parseDate(project.start), end: parseDate(project.end) }))
    .sort((a, b) => a.start - b.start || a.end - b.end);

  if (matching.length === 0) return 0;

  let count = 1;
  let currentEnd = matching[0].end;

  for (let index = 1; index < matching.length; index++) {
    const segment = matching[index];
    const previousMonthEnd = new Date(currentEnd.getFullYear(), currentEnd.getMonth() + 1, 0);
    const nextMonthStart = new Date(segment.start.getFullYear(), segment.start.getMonth(), 1);
    const nextDay = new Date(currentEnd);
    nextDay.setDate(nextDay.getDate() + 1);

    const isSplitAtMonthBoundary =
      currentEnd.getTime() === previousMonthEnd.getTime() &&
      segment.start.getTime() === nextMonthStart.getTime() &&
      nextDay.getTime() === segment.start.getTime();

    if (segment.start <= currentEnd || isSplitAtMonthBoundary) {
      if (segment.end > currentEnd) currentEnd = segment.end;
    } else {
      count += 1;
      currentEnd = segment.end;
    }
  }

  return count;
}

function renderProjectLegend() {
  const types = getProjectTypes();
  const typeNames = types.map(([name]) => name);
  const available = new Set(typeNames);

  selectedProjectTypes = new Set(
    [...selectedProjectTypes].filter(name => name === "__NONE__" || available.has(name))
  );

  ui.projectLegend.innerHTML = "";

  types.forEach(([name, color]) => {
    const count = countLogicalProjects(name);
    const label = document.createElement("label");
    label.className = "legend-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = name;
    checkbox.checked = selectedProjectTypes.size === 0 || selectedProjectTypes.has(name);
    if (!checkbox.checked) label.classList.add("is-off");

    checkbox.addEventListener("change", () => {
      if (selectedProjectTypes.size === 0) {
        selectedProjectTypes = new Set(typeNames);
      }

      selectedProjectTypes.delete("__NONE__");

      if (checkbox.checked) selectedProjectTypes.add(name);
      else selectedProjectTypes.delete(name);

      if (selectedProjectTypes.size === typeNames.length) {
        selectedProjectTypes.clear();
      } else if (selectedProjectTypes.size === 0) {
        selectedProjectTypes = new Set(["__NONE__"]);
      }

      render();
    });

    const swatch = document.createElement("i");
    swatch.className = "legend-swatch";
    swatch.style.setProperty("--legend-color", color);

    const text = document.createElement("span");
    text.className = "legend-text";
    text.innerHTML = `<strong>${escapeHtml(name)}</strong><small>${count} ${count === 1 ? "Projekt" : "Projekte"}</small>`;

    label.append(checkbox, swatch, text);
    ui.projectLegend.appendChild(label);
  });
}

function filteredProjects() {
  if (selectedProjectTypes.has("__NONE__")) return [];
  if (selectedProjectTypes.size === 0) return projects;
  return projects.filter(project => selectedProjectTypes.has(projectType(project)));
}

function assignLanes(segments) {
  const laneEnds = [];
  segments.forEach(segment => {
    let lane = laneEnds.findIndex(end => end < segment.startDay);
    if (lane < 0) { lane = laneEnds.length; laneEnds.push(segment.endDay); }
    else laneEnds[lane] = segment.endDay;
    segment.lane = lane;
  });
}

function openNew(date = null) {
  ui.form.reset();
  fields.id.value = "";
  fields.color.value = "#1686a0";
  fields.status.value = "geplant";
  const value = date || `${selectedYear}-01-01`;
  fields.start.value = value;
  fields.end.value = value;
  ui.drawerTitle.textContent = "Neues Projekt";
  ui.delete.classList.add("hidden");
  openDrawer();
  fields.title.focus();
}

function openEdit(id) {
  const p = projects.find(item => item.id === id);
  if (!p) return;
  fields.id.value = p.id;
  fields.title.value = p.title || "";
  fields.short.value = p.short || "";
  fields.color.value = p.color || "#1686a0";
  fields.start.value = p.start;
  fields.end.value = p.end;
  fields.status.value = p.status || "geplant";
  fields.owner.value = p.owner || "";
  fields.category.value = p.category || "";
  fields.notes.value = p.notes || "";
  ui.drawerTitle.textContent = p.title;
  ui.delete.classList.remove("hidden");
  openDrawer();
}

function openDrawer() {
  ui.drawer.classList.add("open");
  ui.backdrop.classList.add("open");
  ui.drawer.setAttribute("aria-hidden","false");
}

function closeDrawer() {
  ui.drawer.classList.remove("open");
  ui.backdrop.classList.remove("open");
  ui.drawer.setAttribute("aria-hidden","true");
}

async function saveForm(event) {
  event.preventDefault();
  if (fields.end.value < fields.start.value) {
    showToast("Das Enddatum liegt vor dem Startdatum.");
    return;
  }
  checkpoint();
  const existing = projects.find(p => p.id === fields.id.value);
  const project = {
    id: fields.id.value || crypto.randomUUID(),
    title: fields.title.value.trim(),
    short: fields.short.value.trim(),
    color: fields.color.value,
    start: fields.start.value,
    end: fields.end.value,
    status: fields.status.value,
    owner: fields.owner.value.trim(),
    category: fields.category.value.trim(),
    notes: fields.notes.value.trim(),
    updated_at: new Date().toISOString()
  };
  if (existing) Object.assign(existing, project);
  else {
    projects.push(project);
    if (selectedProjectTypes.size > 0 && !selectedProjectTypes.has("__NONE__")) {
      selectedProjectTypes.add(projectType(project));
    }
  }
  await persistProject(project);
  closeDrawer();
  render();
  showToast("Projekt gespeichert.");
}

async function deleteCurrent() {
  const id = fields.id.value;
  const p = projects.find(item => item.id === id);
  if (!p || !confirm(`Projekt „${p.title}“ wirklich löschen?`)) return;
  checkpoint();
  projects = projects.filter(item => item.id !== id);
  await deletePersisted(id);
  closeDrawer();
  render();
  showToast("Projekt gelöscht.");
}

async function moveProjectToDate(id, newStart) {
  const p = projects.find(item => item.id === id);
  if (!p) return;
  checkpoint();
  const duration = daysBetween(p.start, p.end);
  p.start = newStart;
  p.end = isoDate(addDays(parseDate(newStart), duration));
  p.updated_at = new Date().toISOString();
  await persistProject(p);
  render();
  showToast("Projekt verschoben.");
}

function beginResize(event, id) {
  event.preventDefault();
  event.stopPropagation();
  const p = projects.find(item => item.id === id);
  if (!p) return;
  checkpoint();
  const startY = event.clientY;
  const originalEnd = p.end;
  const dayHeight = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--day-height")) || 34;

  const move = moveEvent => {
    const deltaDays = Math.round((moveEvent.clientY - startY) / dayHeight);
    const candidate = addDays(parseDate(originalEnd), deltaDays);
    if (candidate >= parseDate(p.start)) {
      p.end = isoDate(candidate);
      render();
    }
  };
  const up = async () => {
    document.removeEventListener("pointermove", move);
    document.removeEventListener("pointerup", up);
    p.updated_at = new Date().toISOString();
    await persistProject(p);
    showToast("Projektlänge geändert.");
  };
  document.addEventListener("pointermove", move);
  document.addEventListener("pointerup", up, { once: true });
}

function checkpoint() {
  history.push(structuredClone(projects));
  if (history.length > 20) history.shift();
  ui.undo.disabled = history.length === 0;
}

async function undo() {
  if (!history.length) return;
  projects = history.pop();
  ui.undo.disabled = history.length === 0;
  if (supabaseClient) {
    showToast("Rückgängig wird lokal angezeigt. Cloud-Daten bitte danach speichern.");
  } else {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    showToast("Änderung rückgängig gemacht.");
  }
  render();
}

async function persistProject(project) {
  if (supabaseClient) {
    const table = config.tableName || "projects";
    const { error } = await supabaseClient.from(table).upsert(toDatabaseRow(project));
    if (error) { console.error(error); showToast("Speichern in der Cloud fehlgeschlagen."); }
  } else {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }
}

async function deletePersisted(id) {
  if (supabaseClient) {
    const table = config.tableName || "projects";
    const { error } = await supabaseClient.from(table).delete().eq("id", id);
    if (error) { console.error(error); showToast("Löschen in der Cloud fehlgeschlagen."); }
  } else {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }
}

function toDatabaseRow(p) {
  return {
    id: p.id,
    title: p.title,
    short: p.short || "",
    color: p.color || "#1686a0",
    start_date: p.start,
    end_date: p.end,
    status: p.status || "geplant",
    owner: p.owner || "",
    category: p.category || "",
    notes: p.notes || "",
    updated_at: p.updated_at || new Date().toISOString()
  };
}

function fromDatabaseRow(r) {
  return {
    id: r.id,
    title: r.title,
    short: r.short || "",
    color: r.color || "#1686a0",
    start: r.start_date,
    end: r.end_date,
    status: r.status || "geplant",
    owner: r.owner || "",
    category: r.category || "",
    notes: r.notes || "",
    updated_at: r.updated_at
  };
}

function setSyncState(text, className = "") {
  ui.sync.textContent = text;
  ui.sync.className = `sync-state ${className}`;
}

function showToast(text) {
  ui.toast.textContent = text;
  ui.toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => ui.toast.classList.remove("show"), 2100);
}

function getAustrianHolidays(year) {
  const easter = easterSunday(year);
  const list = [
    [new Date(year,0,1),"Neujahr"],[new Date(year,0,6),"Heilige Drei Könige"],
    [addDays(easter,1),"Ostermontag"],[new Date(year,4,1),"Staatsfeiertag"],
    [addDays(easter,39),"Christi Himmelfahrt"],[addDays(easter,50),"Pfingstmontag"],
    [addDays(easter,60),"Fronleichnam"],[new Date(year,7,15),"Mariä Himmelfahrt"],
    [new Date(year,9,26),"Nationalfeiertag"],[new Date(year,10,1),"Allerheiligen"],
    [new Date(year,11,8),"Mariä Empfängnis"],[new Date(year,11,25),"Christtag"],
    [new Date(year,11,26),"Stefanitag"]
  ];
  return Object.fromEntries(list.map(([d,n]) => [isoDate(d),n]));
}

function easterSunday(year) {
  const a=year%19,b=Math.floor(year/100),c=year%100,d=Math.floor(b/4),e=b%4;
  const f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3);
  const h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4;
  const l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451);
  const month=Math.floor((h+l-7*m+114)/31),day=((h+l-7*m+114)%31)+1;
  return new Date(year,month-1,day);
}

function addDays(date, days) { const result=new Date(date); result.setDate(result.getDate()+days); return result; }
function daysBetween(start,end) { return Math.round((parseDate(end)-parseDate(start))/86400000); }
function parseDate(value) { const [y,m,d]=value.split("-").map(Number); return new Date(y,m-1,d); }
function isoDate(date) { return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`; }
function formatDate(value) { return new Intl.DateTimeFormat("de-AT",{day:"2-digit",month:"2-digit",year:"numeric"}).format(parseDate(value)); }
function escapeHtml(value) { return String(value ?? "").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;"); }
