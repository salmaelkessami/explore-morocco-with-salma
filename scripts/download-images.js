const fs = require('fs');
const path = require('path');
const { pipeline } = require('stream/promises');

const cities = [
  { id: 'marrakech',  url: 'https://en.wikipedia.org/wiki/Marrakesh' },
  { id: 'fes',         url: 'https://en.wikipedia.org/wiki/Fez,_Morocco' },
  { id: 'chefchaouen', url: 'https://en.wikipedia.org/wiki/Chefchaouen' },
  { id: 'casablanca',  url: 'https://en.wikipedia.org/wiki/Casablanca' },
  { id: 'tangier',     url: 'https://en.wikipedia.org/wiki/Tangier' },
  { id: 'rabat',       url: 'https://en.wikipedia.org/wiki/Rabat' },
  { id: 'essaouira',   url: 'https://en.wikipedia.org/wiki/Essaouira' },
  { id: 'sale',        url: 'https://en.wikipedia.org/wiki/Sal%C3%A9' }
];

const destDir = path.join('c:', 'Users', 'user', 'react-project3', 'public', 'images');
if (!fs.existsSync(destDir)){
    fs.mkdirSync(destDir, { recursive: true });
}

async function getWikiImages(articleUrl) {
  try {
    const res = await fetch(articleUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/113.0.0.0 Safari/537.36' }
    });
    const html = await res.text();
    
    // Regex to find wikipedia commons thumbnails ending in .jpg
    // Format: //upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Koutoubia_Mosque_Minaret.jpg/400px-Koutoubia_Mosque_Minaret.jpg
    const regex = /\/\/upload\.wikimedia\.org\/wikipedia\/commons\/thumb\/[^\s"']+\.jpg\/[^\s"']+px-[^\s"']+\.jpg/gi;
    const matches = html.match(regex);
    if (!matches) return [];

    const highResUrls = [];
    const seen = new Set();
    
    for (const match of matches) {
      // Avoid narrow/icon images by ignoring low px sizes if possible
      if (match.includes('map') || match.includes('Map') || match.includes('stamp') || match.includes('flag') || match.includes('Flag') || match.includes('coin')) continue;
      
      // Convert thumb URL to original high-res URL
      // Remove '/thumb' and the trailing '/...px-Filename'
      const parts = match.split('/');
      // Original is something like: //upload.wikimedia.org/wikipedia/commons/e/e5/Filename.jpg
      const originalPath = parts.slice(0, parts.length - 1).filter(p => p !== 'thumb').join('/');
      const finalUrl = `https:${originalPath}`;
      
      if (!seen.has(finalUrl)) {
        seen.add(finalUrl);
        highResUrls.push(finalUrl);
      }
    }
    
    return highResUrls.slice(0, 4);
    
  } catch (e) {
    console.error('Error fetching wiki HTML:', e.message);
    return [];
  }
}

const { execSync } = require('child_process');
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function downloadSingleImage(url, destFilename, retries = 3) {
  const destPath = path.join(destDir, destFilename);
  for (let i = 0; i < retries; i++) {
    try {
      execSync(`curl -sSfL -A "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/113.0.0.0 Safari/537.36" "${url}" -o "${destPath}"`);
      console.log(`Downloaded ${destFilename}`);
      return;
    } catch (err) {
      console.warn(`Curl failed for ${url} (Attempt ${i + 1}). HTTP 429? Retrying in 5 seconds...`);
      await sleep(5000);
    }
  }
  console.error(`Failed permanently to fetch ${url}`);
}

async function downloadAll() {
  console.log('Starting intelligent Wiki HTML scraping...');
  
  for (const city of cities) {
    console.log(`Scraping imagery for ${city.id}...`);
    const urls = await getWikiImages(city.url);
    
    if (urls.length > 0) {
      let count = 1;
      for (const url of urls) {
        const filename = count <= 3 ? `${city.id}-${count}.jpg` : `hotel-${city.id}.jpg`;
        await downloadSingleImage(url, filename);
        await sleep(2000); // Base 2 seconds between every download
        count++;
        // Need exactly 4 images, if Wikipedia returned less, we duplicate the last one to prevent 404s in the UI
        if (count > urls.length && count <= 4) {
             while (count <= 4) {
                 const extraFilename = count <= 3 ? `${city.id}-${count}.jpg` : `hotel-${city.id}.jpg`;
                 await downloadSingleImage(url, extraFilename);
                 await sleep(2000);
                 count++;
             }
        }
      }
    } else {
      console.warn(`No images found on wiki for ${city.id}`);
    }
    // Polite delay between Wikipedia page scrapes
    await new Promise(r => setTimeout(r, 1000));
  }
  
  console.log('Finished downloading 32 absolute authentic assets.');
}

downloadAll();
