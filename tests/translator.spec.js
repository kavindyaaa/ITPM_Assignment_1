import { test, expect } from '@playwright/test';

/**
 * Data extracted from your "IT23248076 - Test Cases.xlsx" file.
 * Total scenarios: 35 (24 Positive, 10 Negative, 1 UI)
 */
const testData = [
  { id: 'Pos_Fun_0001', name: 'Simple daily sentence', input: 'mama office yanavaa', expected: 'මම office යනවා' },
  { id: 'Pos_Fun_0002', name: 'Greeting question', input: 'oyaata kohomadha?', expected: 'ඔයාට කොහොමද?' },
  { id: 'Pos_Fun_0003', name: 'Imperative command', input: 'vahaama enna', expected: 'වහාම එන්න' },
  { id: 'Pos_Fun_0004', name: 'Negative sentence', input: 'mata eeka epaa', expected: 'මට ඒක එපා' },
  { id: 'Pos_Fun_0005', name: 'Polite request', input: 'karuNaakaralaa mata podi udhavvak karanna puLuvandha?', expected: 'කරුණාකරලා මට පොඩි උදව්වක් කරන්න පුළුවන්ද?' },
  { id: 'Pos_Fun_0006', name: 'Compound sentence', input: 'api movie balamu', expected: 'අපි movie බලමු' },
  { id: 'Pos_Fun_0007', name: 'Past tense', input: 'mama campus giyaa', expected: 'මම campus ගියා' },
  { id: 'Pos_Fun_0008', name: 'Future tense', input: 'api heta enavaa', expected: 'අපි හෙට එනවා' },
  { id: 'Pos_Fun_0009', name: 'Plural pronoun', input: 'oyaalaa enavadha?', expected: 'ඔයාලා එනවද?' },
  { id: 'Pos_Fun_0010', name: 'Repeated words', input: 'hari hari lassanayi', expected: 'හරි හරි ලස්සනයි' },
  { id: 'Pos_Fun_0011', name: 'Daily phrase', input: 'mata nidhimathayi', expected: 'මට නිදිමතයි' },
  { id: 'Pos_Fun_0012', name: 'English place name', input: 'api trip eka Kandy valata yamu', expected: 'අපි trip එක Kandy වලට යමු' },
  { id: 'Pos_Fun_0013', name: 'Technical term', input: 'WiFi eka vaeda karaa', expected: 'WiFi එක වැඩ කරා' },
  { id: 'Pos_Fun_0014', name: 'Daily sentence', input: 'koo balanna', expected: 'කෝ බලන්න' },
  { id: 'Pos_Fun_0015', name: 'Command informal', input: 'issarahata yanna', expected: 'ඉස්සරහට යන්න' },
  { id: 'Pos_Fun_0016', name: 'Date format', input: 'adha dhavasa 2026-05-21', expected: 'අද දවස 2026-05-21' },
  { id: 'Pos_Fun_0017', name: 'Past tense', input: 'iiyee giyaa', expected: 'ඊයේ ගියා' },
  { id: 'Pos_Fun_0018', name: 'Time format', input: 'meeting eka 7.30 AM', expected: 'meeting එක 7.30 AM' },
  { id: 'Pos_Fun_0019', name: 'Multiple spaces', input: 'mama   gedhara   yanavaa', expected: 'මම ගෙදර යනවා' },
  { id: 'Pos_Fun_0020', name: 'Line break input', input: 'api passee kathaa karamu', expected: 'අපි පස්සේ කතා කරමු' },
  { id: 'Pos_Fun_0021', name: 'Slang sentence', input: 'ela machan supiri', expected: 'එල මචන් සුපිරි' },
  { id: 'Pos_Fun_0022', name: 'Request form', input: 'puLuvannam mata email ekak evanna', expected: 'පුළුවන්නම් මට email එකක් එවන්න' },
  { id: 'Pos_Fun_0023', name: 'Paragraph text', input: 'thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa thaaththaa', expected: 'තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා තාත්තා ' },
  { id: 'Pos_Fun_0024', name: 'Abbreviation preserved', input: 'ID eka dhenna', expected: 'ID එක දෙන්න' },

  { id: 'Neg_UI_0001', name: 'Output not updated after page reload', input: 'man pasal yanavaa', expected: 'මන් පාසල් යනවා' },
  { id: 'Neg_Fun_0002', name: 'Heavy slang', input: 'adoo bn mokada wenne', expected: 'අඩෝ බන් මොකද වෙන්නේ' },
  { id: 'Neg_Fun_0003', name: 'Random symbols', input: '!! mama yanawa ###', expected: '!! මම යනවා ###' },
  { id: 'Neg_Fun_0004', name: 'Long mixed text', input: 'mama office yanavaa but traffic thiyenavaa nisaa api late wenavaa and meeting eka reschedule karanna wenavaa.', expected: 'මම office යනවා but traffic තියෙනවා නිසා අපි late wenavaa and meeting එක reschedule කරන්න වෙනවා.' },
  { id: 'Neg_Fun_0005', name: 'No vowels', input: 'mm gdr ynv', expected: 'මම ගෙදර යනවා' },
  { id: 'Neg_Fun_0006', name: 'Repeated symbols', input: '!!!!????', expected: 'No output' },
  { id: 'Neg_Fun_0007', name: 'Numeric heavy', input: '12345 67890', expected: 'No meaningful output' },
  { id: 'Neg_Fun_0008', name: 'Empty input', input: '', expected: 'No output' },
  { id: 'Neg_Fun_0009', name: 'Emoji input', input: '😊😊', expected: 'Incorrect handling' },
  { id: 'Neg_Fun_0010', name: 'Broken sentence', input: 'mama yanawa ehema nisaa', expected: 'මම යනවා එහෙම නිසා' }
];

test.describe('IT3040 Assignment: Swift Translator Automation', () => {

  test.beforeEach(async ({ page }) => {
    // Navigate to the translator and wait for it to load
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  });

  for (const scenario of testData) {
    test(`${scenario.id}: ${scenario.name} | IT23248076`, async ({ page }, testInfo) => {
      // 1. Identify Input and Output fields
      // Based on the site structure, we find the first and last textareas
      const inputArea = page.getByPlaceholder("Input Your Singlish Text Here.");
      const outputArea = page.locator('div.bg-slate-50');

      // 2. Perform actions
      await inputArea.fill(scenario.input);
      
      // 3. Wait for real-time conversion (Brief delay for JS to run)
      await page.waitForTimeout(1000); 

      // 4. Capture Actual Output
      const actualOutput = await outputArea.innerHTML();

      // 5. Log for Excel Reporting
      console.log(`TC ID: ${scenario.id}`);
      console.log(`Actual Output: ${actualOutput}`);

      // 6. Attach to report for easy copying
      testInfo.annotations.push({
        type: 'Actual Output (Sinhala)',
        description: actualOutput
      });

      await expect(outputArea).toHaveText(scenario.expected);

      // // 7. Verify Result (Assertions)
      // // Note: Negative scenarios might fail this assertion, which validates the "Failure"
      // if (scenario.id.startsWith('Pos')) {
        
      // } else {
      //   // For Negative scenarios, we expect some inconsistency or capture the bug
      //   console.warn(`[NEG] ${scenario.id} captured result: ${actualOutput}`);
      // }
    });
  }

  
});