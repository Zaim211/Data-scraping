// Solution 1 ============================================

// const puppeteer = require("puppeteer-extra");
// const StealthPlugin = require("puppeteer-extra-plugin-stealth");
// const { parse } = require("json2csv");
// const { Cluster } = require("puppeteer-cluster");

// // Add stealth plugin to avoid detection
// puppeteer.use(StealthPlugin());

// // Utility function for delay
// const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// class ScrapeController {
//   static async submit(req, res) {
//     let cluster;
//     try {
//       const { businessCategory, location, leadCount } = req.body;
      
//       // Validate inputs
//       if (!businessCategory?.trim() || !location?.trim()) {
//         return res.status(400).json({ 
//           error: "Invalid input",
//           message: "Please provide valid business category and location"
//         });
//       }

//       const maxLeads = Math.min(parseInt(leadCount) || 10, 400);
//       const searchQuery = `${businessCategory.trim()} in ${location.trim()}`;
//       console.log(`Starting scrape for: "${searchQuery}"`);

//       // Create cluster with more generous timeouts
//       cluster = await Cluster.launch({
//         concurrency: Cluster.CONCURRENCY_BROWSER,
//         maxConcurrency: 1, // Reduce to 1 for stability
//         puppeteerOptions: {
//           headless: "new",
//           args: [
//             '--no-sandbox',
//             '--disable-setuid-sandbox',
//             '--disable-dev-shm-usage',
//             '--disable-web-security',
//             '--disable-features=IsolateOrigins,site-per-process',
//             '--window-size=1920,1080'
//           ],
//           timeout: 120000,
//           defaultViewport: null
//         },
//         retryLimit: 3,
//         retryDelay: 10000,
//         timeout: 180000, // 3 minute timeout for tasks
//         workerCreationDelay: 2000 // Add delay between worker creation
//       });

//       // Setup task handler with improved error handling
//       await cluster.task(async ({ page, data: { url, maxLeads } }) => {
//         try {
//           // Configure page settings
//           await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36');
//           await page.setExtraHTTPHeaders({
//             'Accept-Language': 'en-US,en;q=0.9'
//           });
//           await page.setJavaScriptEnabled(true);
//           await page.setDefaultNavigationTimeout(60000);

//           console.log(`Navigating to: ${url}`);
//           await page.goto(url, { 
//             waitUntil: "domcontentloaded",
//             timeout: 60000 
//           });

//           // Wait for results with multiple fallback strategies
//           let feedSelector = null;
//           const possibleSelectors = [
//             '[role="feed"]', 
//             '.Nv2PK',
//             '.THOPZb',
//             '.qBF1Pd',
//             '.V0h1Ob-haAclf'
//           ];

//           for (const selector of possibleSelectors) {
//             try {
//               await page.waitForSelector(selector, { timeout: 10000 });
//               feedSelector = selector;
//               break;
//             } catch (e) {
//               console.log(`Selector ${selector} not found, trying next`);
//             }
//           }

//           if (!feedSelector) {
//             throw new Error("Could not find results container on page");
//           }

//           let results = [];
//           let previousHeight = 0;
//           let attempts = 0;
//           const maxAttempts = 15;

//           while (results.length < maxLeads && attempts < maxAttempts) {
//             // Scroll to load more results
//             await page.evaluate((selector) => {
//               const feed = document.querySelector(selector);
//               if (feed) feed.scrollBy(0, 1000);
//             }, feedSelector);

//             // Random delay between 1-3 seconds
//             await delay(1000 + Math.random() * 2000);

//             // Extract visible results with multiple selector strategies
//             const newResults = await page.evaluate((selector) => {
//               const items = Array.from(document.querySelectorAll(`${selector} > div`));
//               return items.map(el => {
//                 try {
//                   const name = el.querySelector('div.fontHeadlineSmall')?.textContent?.trim() || 
//                               el.querySelector('div.qBF1Pd')?.textContent?.trim();
                  
//                   const address = Array.from(el.querySelectorAll('div.W4Efsd'))
//                     .find(el => el.textContent.includes('Address:'))?.textContent
//                     ?.replace('Address:', '')?.trim() || "Not available";
                  
//                   const phone = Array.from(el.querySelectorAll('div.W4Efsd'))
//                     .find(el => el.textContent.includes('Phone:'))?.textContent
//                     ?.replace('Phone:', '')?.trim() || "Not available";
                  
//                   const website = el.querySelector('a[href*="//www.google.com/url?"]')?.getAttribute('href')
//                     ?.match(/url\?q=([^&]+)/)?.[1] || "";
                  
//                   return name ? {
//                     name,
//                     address,
//                     phone,
//                     website: website ? decodeURIComponent(website) : "",
//                     link: el.querySelector('a[href*="/maps/place/"]')?.href?.split('?')[0] || ""
//                   } : null;
//                 } catch (e) {
//                   return null;
//                 }
//               }).filter(Boolean);
//             }, feedSelector);

//             // Deduplicate results
//             newResults.forEach(result => {
//               if (!results.some(r => r.name === result.name && r.address === result.address)) {
//                 results.push(result);
//               }
//             });

//             // Check if we're stuck
//             const newHeight = await page.evaluate((selector) => {
//               const feed = document.querySelector(selector);
//               return feed ? feed.scrollHeight : 0;
//             }, feedSelector);

//             if (newHeight === previousHeight) {
//               attempts++;
//               console.log(`No new content loaded, attempt ${attempts}/${maxAttempts}`);
//             } else {
//               attempts = 0; // Reset if we got new content
//             }
//             previousHeight = newHeight;

//             // Early exit if we have enough results
//             if (results.length >= maxLeads) break;
//           }

//           return results.slice(0, maxLeads);

//         } catch (error) {
//           console.error(`Error in scraping task: ${error.message}`);
//           throw error; // Re-throw to trigger retry
//         }
//       });

//       // Queue multiple search URLs for redundancy
//       const searchUrls = [
//         `https://www.google.com/maps/search/${encodeURIComponent(searchQuery)}`,
//         `https://www.google.com/maps/search/${encodeURIComponent(businessCategory)}+${encodeURIComponent(location)}`
//       ];

//       // Execute searches with timeout handling
//       const results = await Promise.any(
//         searchUrls.map(url => 
//           cluster.execute({ url, maxLeads })
//             .catch(error => {
//               console.error(`Error scraping ${url}: ${error.message}`);
//               return []; // Return empty array on error
//             })
//         )
//       );

//       if (results.length === 0) {
//         throw new Error(`No results found for "${searchQuery}". Try different search terms or check if Google is blocking requests.`);
//       }

//       // Send response
//       if (req.accepts('json')) {
//         res.json({
//           success: true,
//           count: results.length,
//           leads: results
//         });
//       } else {
//         const csv = parse(results, { 
//           fields: ['name', 'address', 'phone', 'website', 'link'] 
//         });
//         res.setHeader('Content-Type', 'text/csv');
//         res.setHeader('Content-Disposition', `attachment; filename=${businessCategory}_${location}_leads.csv`);
//         res.send(csv);
//       }

//     } catch (error) {
//       console.error("Scraping error:", error);
//       res.status(500).json({
//         error: "Scraping failed",
//         message: error.message.includes('No results found') 
//           ? error.message 
//           : "The scraper encountered an error. This might be due to Google blocking requests. Try again later or with different search terms.",
//         details: process.env.NODE_ENV === 'development' ? error.stack : undefined
//       });
//     } finally {
//       if (cluster) {
//         try {
//           await cluster.idle();
//           await cluster.close();
//         } catch (e) {
//           console.error('Error closing cluster:', e);
//         }
//       }
//     }
//   }
// }

// module.exports = ScrapeController;





// Solution 2 ============================================

// const puppeteer = require("puppeteer-extra");
// const StealthPlugin = require("puppeteer-extra-plugin-stealth");
// const { parse } = require("json2csv");

// puppeteer.use(StealthPlugin());

// // Custom delay function with logging
// const delay = (ms, reason = '') => {
//   console.log(`Delaying ${ms}ms ${reason}`);
//   return new Promise(resolve => setTimeout(resolve, ms));
// };

// class ScrapeController {
//   static async submit(req, res) {
//     let browser;
//     const startTime = Date.now(); // Define startTime here
    
//     try {
//       const { businessCategory, location, leadCount } = req.body;
      
//       if (!businessCategory?.trim() || !location?.trim()) {
//         return res.status(400).json({ 
//           error: "Invalid input",
//           message: "Please provide valid business category and location"
//         });
//       }

//       const maxLeads = Math.min(parseInt(leadCount) || 10, 400);
//       const searchQuery = `${businessCategory.trim()} in ${location.trim()}`;
//       console.log(`Starting scrape for: "${searchQuery}"`);

//       // Launch browser with optimized settings
//       browser = await puppeteer.launch({
//         headless: "new",
//         args: [
//           '--no-sandbox',
//           '--disable-setuid-sandbox',
//           '--disable-dev-shm-usage',
//           '--window-size=1920,1080'
//         ],
//         timeout: 120000
//       });

//       const page = await browser.newPage();
//       await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36');
//       await page.setExtraHTTPHeaders({
//         'Accept-Language': 'en-US,en;q=0.9'
//       });
//       await page.setDefaultNavigationTimeout(30000);
//       await page.setViewport({ width: 1920, height: 1080 });

//       // Navigate directly to the search URL
//       const url = `https://www.google.com/maps/search/${encodeURIComponent(searchQuery)}`;
//       console.log(`Navigating to: ${url}`);
//       await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });

//       // Wait for results with multiple fallback strategies
//       const waitForResults = async () => {
//         const selectors = [
//           '[role="feed"]', 
//           'div[aria-label*="results"]',
//           'div[aria-label*="Results for"]',
//           'div.Nv2PK'
//         ];
        
//         for (const selector of selectors) {
//           try {
//             await page.waitForSelector(selector, { timeout: 5000 });
//             return selector;
//           } catch (e) {
//             console.log(`Selector ${selector} not found, trying next`);
//           }
//         }
//         throw new Error("Could not find results container");
//       };

//       const resultsSelector = await waitForResults();
//       console.log(`Using selector: ${resultsSelector}`);

//       let results = [];
//       let lastCount = 0;
//       let staleCount = 0;
//       const maxStale = 3;

//       // Fast scrolling and extraction
//       while (results.length < maxLeads && staleCount < maxStale) {
//         // Extract all visible cards at once
//         const newResults = await page.evaluate((selector) => {
//           const cards = Array.from(document.querySelectorAll(`${selector} > div`));
//           return cards.map(card => {
//             try {
//               // Extract from card without clicking (faster)
//               const name = card.querySelector('div.fontHeadlineSmall, div.qBF1Pd')?.textContent?.trim() || "Not available";
              
//               // Get all info elements
//               const infoElements = Array.from(card.querySelectorAll('div.W4Efsd'));
              
//               // Extract address
//               const addressEl = infoElements.find(el => 
//                 el.textContent.match(/Address:|Adresse:|address|adresse/i)
//               );
//               const address = addressEl?.textContent.replace(/Address:|Adresse:/i, '').trim() || "Not available";
              
//               // Extract phone
//               const phoneEl = infoElements.find(el => 
//                 el.textContent.match(/Phone:|Téléphone:|phone|tel/i)
//               );
//               const phone = phoneEl?.textContent.replace(/Phone:|Téléphone:/i, '').trim() || "Not available";
              
//               // Extract website
//               const website = card.querySelector('a[href*="//www.google.com/url?"]')?.getAttribute('href')
//                 ?.match(/url\?q=([^&]+)/)?.[1] || "";

//               return {
//                 name,
//                 address,
//                 phone,
//                 website: website ? decodeURIComponent(website) : "",
//                 link: card.querySelector('a[href*="/maps/place/"]')?.href?.split('?')[0] || ""
//               };
//             } catch (e) {
//               return null;
//             }
//           }).filter(Boolean);
//         }, resultsSelector);

//         // Deduplicate and add new results
//         newResults.forEach(result => {
//           if (!results.some(r => r.name === result.name && r.address === result.address)) {
//             results.push(result);
//             console.log(`Found: ${result.name} | ${result.phone} | ${result.address}`);
//           }
//         });

//         // Check progress
//         if (results.length === lastCount) {
//           staleCount++;
//           console.log(`No new results found (${staleCount}/${maxStale})`);
//         } else {
//           staleCount = 0;
//           lastCount = results.length;
//         }

//         // Scroll to load more if needed
//         if (results.length < maxLeads) {
//           await page.evaluate((selector) => {
//             const feed = document.querySelector(selector);
//             if (feed) feed.scrollBy(0, 1000);
//           }, resultsSelector);
//           await delay(1000, 'for scrolling');
//         }
//       }

//       // Final results processing
//       const finalResults = results.slice(0, maxLeads);
//       const duration = (Date.now() - startTime) / 1000;
//       console.log(`Scraped ${finalResults.length} leads in ${duration.toFixed(2)} seconds`);

//       if (finalResults.length === 0) {
//         throw new Error(`No results found for "${searchQuery}". Try different search terms.`);
//       }

//       // Send response
//       if (req.accepts('json')) {
//         res.json({
//           success: true,
//           count: finalResults.length,
//           leads: finalResults,
//           duration: duration
//         });
//       } else {
//         const csv = parse(finalResults, { 
//           fields: ['name', 'address', 'phone', 'website', 'link'] 
//         });
//         res.setHeader('Content-Type', 'text/csv');
//         res.setHeader('Content-Disposition', `attachment; filename=${businessCategory}_${location}_leads.csv`);
//         res.send(csv);
//       }

//     } catch (error) {
//       console.error("Scraping error:", error);
//       res.status(500).json({
//         error: "Scraping failed",
//         message: error.message,
//         details: process.env.NODE_ENV === 'development' ? error.stack : undefined
//       });
//     } finally {
//       if (browser) await browser.close();
//     }
//   }
// }

// module.exports = ScrapeController;

// Solution 3 ============================================
const puppeteer = require("puppeteer-extra");
const StealthPlugin = require("puppeteer-extra-plugin-stealth");
const { parse } = require("json2csv");

puppeteer.use(StealthPlugin());

const delay = (ms, reason = '') => {
  console.log(`Delaying ${ms}ms ${reason}`);
  return new Promise(resolve => setTimeout(resolve, ms));
};

class ScrapeController {
  static async submit(req, res) {
    let browser;
    const startTime = Date.now();

    try {
      const { businessCategory, location, leadCount } = req.body;
      if (!businessCategory?.trim() || !location?.trim()) {
        return res.status(400).json({
          error: "Invalid input",
          message: "Please provide valid business category and location"
        });
      }

      const maxLeads = Math.min(parseInt(leadCount));
      const searchQuery = `${businessCategory.trim()} in ${location.trim()}`;
      console.log(`Starting scrape for: "${searchQuery}"`);

      browser = await puppeteer.launch({
        headless: "new",
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1920,1080'],
        timeout: 120000
      });

      const page = await browser.newPage();
      await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36');
      await page.setViewport({ width: 1920, height: 1080 });
      await page.setDefaultNavigationTimeout(30000);

      const url = `https://www.google.com/maps/search/${encodeURIComponent(searchQuery)}`;
      console.log(`Navigating to: ${url}`);
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });

      await page.waitForSelector('[role="feed"]', { timeout: 15000 });
      console.log('Feed loaded');

      let results = [];
      const cardSelector = '[role="feed"] > div';

      const cardHandles = await page.$$(cardSelector);
      console.log(`Found ${cardHandles.length} cards`);

      for (const [index, card] of cardHandles.entries()) {
        if (results.length >= maxLeads) break;
      
        try {
          console.log(`Scraping card ${index + 1} of ${cardHandles.length}`);
      
          // Try to extract phone directly from the card
          const cardInfo = await card.evaluate(el => {
            const getText = (selector) => el.querySelector(selector)?.textContent?.trim() || '';
            const name = getText('div.fontHeadlineSmall, div.qBF1Pd');
            const address = getText('.W4Efsd'); // Might need adjustment if multiple W4Efsd
      
            // Look for any element that matches a phone pattern
            const phoneMatch = Array.from(el.querySelectorAll('span, div')).find(e =>
              e.textContent.match(/\d{2}\s?\d{2}\s?\d{2}\s?\d{2}\s?\d{2}/)
            );
            const phone = phoneMatch?.textContent?.trim() || '';
      
            return { name, address, phone };
          });
      
          let phone = cardInfo.phone;
          let address = cardInfo.address;
          let website = '';
          let link = '';
      
          if (!phone) {
            await card.click();
            await page.waitForSelector('h1.DUwDvf', { timeout: 10000 });
            await delay(1000, 'waiting for details panel');
      
            const detail = await page.evaluate(() => {
                const getText = (selector) => document.querySelector(selector)?.textContent?.trim() || '';
                const getHref = (selector) => document.querySelector(selector)?.href || '';
              
                const name = getText('h1.DUwDvf');
                const address = getText('[data-item-id="address"]');
                const website = getHref('[data-item-id="authority"] a');
                const link = window.location.href.split('@')[0] || "";
              
                // Flexible regex for numbers like +212 5 24 43 74 70 or 0524-437470
                const phoneRegex = /(\+?\d[\d\s.\-()]{7,})/g;
                
                let phone = 'Not available';
                
                const elements = Array.from(document.querySelectorAll('button, div, span'));
                for (const el of elements) {
                  const matches = el.textContent?.match(phoneRegex);
                  if (matches) {
                    phone = matches[0].replace(/\s+/g, ' ').trim();
                    break;
                  }
                }
              
                return { name, address, phone, website, link };
              });
              
              
      
            phone = detail.phone;
            address = detail.address || address;
            website = detail.website;
            link = detail.link;
          }
      
          if (!results.some(r => r.name === cardInfo.name && r.address === address)) {
            results.push({
              name: cardInfo.name,
              address,
              phone: phone || 'Not available',
              website,
              link
            });
            console.log(`Added: ${cardInfo.name} | ${phone} | ${address}`);
          } else {
            console.log(`Skipped duplicate: ${cardInfo.name}`);
          }
      
        } catch (err) {
          console.error(`Error scraping card ${index + 1}:`, err.message);
        }
      
        await delay(800, 'before next card');
      }
      

      const duration = (Date.now() - startTime) / 1000;
      console.log(`Scraped ${results.length} leads in ${duration.toFixed(2)}s`);

      if (results.length === 0) {
        throw new Error(`No results found for "${searchQuery}". Try different search terms.`);
      }

      if (req.accepts('json')) {
        res.json({ success: true, count: results.length, leads: results, duration });
      } else {
        const csv = parse(results, { fields: ['name', 'address', 'phone', 'website', 'link'] });
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename=${businessCategory}_${location}_leads.csv`);
        res.send(csv);
      }

    } catch (error) {
      console.error("Scraping error:", error);
      res.status(500).json({
        error: "Scraping failed",
        message: error.message
      });
    } finally {
      if (browser) await browser.close();
    }
  }
}

module.exports = ScrapeController;






