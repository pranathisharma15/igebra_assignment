// scripts/seedFirestore.js
require('dotenv').config();
const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');

const svcPath = process.env.FIREBASE_ADMIN_SDK_PATH;
if (!svcPath) {
  console.error("ERROR: set FIREBASE_ADMIN_SDK_PATH in your .env.local (path to serviceAccountKey.json)");
  process.exit(1);
}

if (!fs.existsSync(svcPath)) {
  console.error(`ERROR: service account file not found at ${svcPath}`);
  process.exit(1);
}

const serviceAccount = require(path.resolve(svcPath));
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});
const db = admin.firestore();

// helper random normal
function randn(mean=0, sd=1) {
  let u=0,v=0;
  while(u===0) u=Math.random();
  while(v===0) v=Math.random();
  let num = Math.sqrt(-2.0*Math.log(u)) * Math.cos(2*Math.PI*v);
  return num*sd + mean;
}

function clip(v, a=0, b=100) { return Math.max(a, Math.min(b, v)); }

(async function seed(){
  const n = 206;
  console.log(`Seeding ${n} students to Firestore (collection: students)`);

  const batch = db.batch();
  for (let i=0; i<n; i++){
    const student_id = `S${1000+i}`;
    const name = `Student_${i+1}`;
    const className = ["Grade 7","Grade 8","Grade 9","Grade 10"][Math.floor(Math.random()*4)];
    const comprehension = Number(clip(randn(70,12)).toFixed(2));
    const attention = Number(clip(comprehension + randn(0,8)).toFixed(2));
    const focus = Number(clip(0.6*comprehension + randn(10,10)).toFixed(2));
    const retention = Number(clip(0.7*comprehension + randn(5,12)).toFixed(2));
    const engagement_time = Number(clip(randn(45,15), 5, 180).toFixed(2));
    let assessment_score = 0.28*comprehension + 0.22*attention + 0.18*focus + 0.18*retention + 0.01*engagement_time + randn(0,6);
    assessment_score = Number(clip(assessment_score).toFixed(2));

    // Simple heuristic cluster/persona
    let cluster = 3;
    if (comprehension > 78 && attention > 72) cluster = 0; // Attentive high-performers
    else if (engagement_time < 30) cluster = 2; // Low engagement
    else if (retention < 55) cluster = 1; // Needs reinforcement

    const docRef = db.collection('students').doc(student_id);
    batch.set(docRef, {
      student_id,
      name,
      class: className,
      comprehension,
      attention,
      focus,
      retention,
      engagement_time,
      assessment_score,
      cluster
    });
  }

  // commit in batches (here small enough)
  await batch.commit();
  console.log("Seeding complete — check your Firestore console under collection 'students'.");
  process.exit(0);
})();
