const singlishInput = document.getElementById('singlishInput');
const unicodeOutput = document.getElementById('unicodeOutput');
const copyBtn = document.getElementById('copyBtn');
const clearBtn = document.getElementById('clearBtn');

// Ordered from longest sequence to shortest so multi-character rules match first
const mappingRules = [
  // Nasals (Sanyaka)
  { key: 'nndha', val: 'ඳ' },
  { key: 'nnda', val: 'ඬ' },
  { key: 'nnga', val: 'ඟ' },
  { key: 'nndh', val: 'ඳ්' },
  { key: 'nnd', val: 'ඬ්' },
  { key: 'nng', val: 'ඟ්' },

  // Special Auxiliaries (Yansaya & Repaya)
  { key: '\\y', val: '්‍ය' },
  { key: 'Y', val: '්‍ය' },
  { key: '\\r', val: 'ර්' },
  { key: 'R', val: 'ර්' },

  // Consonant + Vowel Modifiers (Pillam) - applied when preceded by a Halant (්)
  { key: '්ru', val: 'ෘ' },
  { key: '්au', val: 'ෞ' },
  { key: '්aa', val: 'ා' },
  { key: '්Aa', val: 'ෑ' },
  { key: '්A)', val: 'ෑ' },
  { key: '්ae', val: 'ෑ' },
  { key: '්\\a', val: 'ැ' },
  { key: '්A', val: 'ැ' },
  { key: '්ii', val: 'ී' },
  { key: '්i', val: 'ි' },
  { key: '්uu', val: 'ූ' },
  { key: '්u)', val: 'ූ' },
  { key: '්u', val: 'ු' },
  { key: '්ee', val: 'ේ' },
  { key: '්ea', val: 'ේ' },
  { key: '්e', val: 'ෙ' },
  { key: '්oo', val: 'ෝ' },
  { key: '්o', val: 'ො' },
  { key: '්I', val: 'ෛ' },
  { key: '්a', val: '' }, // Inherent 'a' removes the Halant (්)

  // Standalone Vowels
  { key: 'aa', val: 'ආ' },
  { key: 'Aa', val: 'ඈ' },
  { key: 'A)', val: 'ඈ' },
  { key: 'ae', val: 'ඈ' },
  { key: '\\a', val: 'ඇ' },
  { key: 'A', val: 'ඇ' },
  { key: 'ii', val: 'ඊ' },
  { key: 'i', val: 'ඉ' },
  { key: 'uu', val: 'ඌ' },
  { key: 'u)', val: 'ඌ' },
  { key: 'u', val: 'උ' },
  { key: 'ee', val: 'ඒ' },
  { key: 'ea', val: 'ඒ' },
  { key: 'e', val: 'එ' },
  { key: 'oo', val: 'ඕ' },
  { key: 'o', val: 'ඔ' },
  { key: 'au', val: 'ඖ' },
  { key: 'I', val: 'ඓ' },
  { key: 'a', val: 'අ' },

  // Aspirated & Special Consonants (default with Halant ්)
  { key: 'kh', val: 'ඛ්' },
  { key: 'gh', val: 'ඝ්' },
  { key: 'ch', val: 'ඡ්' },
  { key: 'jh', val: 'ඣ්' },
  { key: 'th', val: 'ථ්' },
  { key: 'dh', val: 'ධ්' },
  { key: 'ph', val: 'ඵ්' },
  { key: 'bh', val: 'භ්' },
  { key: 'sh', val: 'ශ්' },
  { key: 'Sh', val: 'ෂ්' },
  { key: 'Th', val: 'ඨ්' },
  { key: 'Dh', val: 'ඪ්' },
  { key: 'Lu', val: 'ළු' },
  { key: 'L', val: 'ළ්' },
  { key: 'N', val: 'ණ්' },
  { key: 'T', val: 'ට්' },
  { key: 'D', val: 'ඩ්' },

  // Base Consonants (default with Halant ්)
  { key: 'k', val: 'ක්' },
  { key: 'g', val: 'ග්' },
  { key: 'c', val: 'ච්' },
  { key: 'j', val: 'ජ්' },
  { key: 't', val: 'ත්' },
  { key: 'd', val: 'ද්' },
  { key: 'n', val: 'න්' },
  { key: 'p', val: 'ප්' },
  { key: 'b', val: 'බ්' },
  { key: 'm', val: 'ම්' },
  { key: 'y', val: 'ය්' },
  { key: 'r', val: 'ර්' },
  { key: 'l', val: 'ල්' },
  { key: 'v', val: 'ව්' },
  { key: 'w', val: 'ව්' },
  { key: 's', val: 'ස්' },
  { key: 'h', val: 'හ්' },
  { key: 'f', val: 'ෆ්' }
];

function convertText(text) {
  let result = text;
  for (const rule of mappingRules) {
    result = result.split(rule.key).join(rule.val);
  }
  return result;
}

singlishInput.addEventListener('input', () => {
  unicodeOutput.value = convertText(singlishInput.value);
});

copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(unicodeOutput.value);
  copyBtn.textContent = 'Copied!';
  setTimeout(() => { copyBtn.textContent = 'Copy Unicode'; }, 1500);
});

clearBtn.addEventListener('click', () => {
  singlishInput.value = '';
  unicodeOutput.value = '';
  singlishInput.focus();
});
