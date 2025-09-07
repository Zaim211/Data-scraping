const puppeteer = require("puppeteer");
const fs = require("fs");
const { parse } = require("json2csv");

async function scrapeGoogleMaps() {
    const browser = await puppeteer.launch({ headless: false });
    const page = await browser.newPage();

    const searchQuery = "coach sportif Paris";
    await page.goto(`https://www.google.com/maps/search/${searchQuery}`, { waitUntil: "networkidle2" });

    // Wait for initial results to load
    const resultSelector = ".Nv2PK"; // Adjusted class selector
    // await page.waitForSelector(resultSelector, { timeout: 600000 });
    await page.waitForSelector(resultSelector, '.loading', { hidden: true, timeout: 10000 });

    let previousHeight = 0;
    let scrollAttempts = 0;
    const targetCoachCount = 1000; // Target number of coaches
    const maxScrolls = 10000; // Max scroll attempts (increase this)
    const maxTimeLimit = 60 * 60 * 1000; // Set a time limit for scraping

    const startTime = Date.now();
    let scrapedCoaches = 0;

    // Scroll and scrape until we reach the target number of coaches or time limit
    while (scrapedCoaches < targetCoachCount && scrollAttempts < maxScrolls && Date.now() - startTime < maxTimeLimit) {
        console.log(`Scrolling... Attempt ${scrollAttempts + 1}, Coaches Found: ${scrapedCoaches}`);

        // Scroll down by 1000 pixels
        await page.evaluate(() => {
            document.querySelector(".m6QErb").scrollBy(0, 1000);
        });

        // Wait for new results to load (adjusted for better loading)
        await new Promise(resolve => setTimeout(resolve, 10000)); // Wait 5 seconds after each scroll

        // Get the current height of the scroll container to determine if new content is loaded
        const newHeight = await page.evaluate(() => {
            return document.querySelector(".m6QErb").scrollHeight;
        });

        // Scrape data after scrolling
        const newResults = await page.evaluate(() => {
            let items = [];
            document.querySelectorAll(".Nv2PK").forEach((el) => {
                let name = el.querySelector(".qBF1Pd")?.textContent.trim();
                let phone = el.querySelector(".UsdlK")?.textContent.trim();
                if (name && phone) {
                    items.push({ name, phone });
                }
            });
            return items;
        });

        // Add new results to the scraped count
        scrapedCoaches += newResults.length;

        console.log(`Found ${newResults.length} new coaches. Total coaches scraped: ${scrapedCoaches}`);

        // Stop if no new content is loading
        if (newHeight === previousHeight && newResults.length === 0) {
            console.log("No new content loading and no new coaches found. Stopping scroll.");
            break;
        }

        // If we reach a "Load More" button, click it to load additional coaches
        const loadMoreButton = await page.$('button[jsaction="pane.paginationSection.loadMore"]');
        if (loadMoreButton) {
            console.log("Clicking 'Load More' button...");
            await loadMoreButton.click();
            await page.waitForTimeout(5000); // Wait for the results to reload
        }

        previousHeight = newHeight;
        scrollAttempts++;
    }

    console.log("Finished scrolling. Starting to scrape data...");

    // Scrape final data after scrolling
    const finalResults = await page.evaluate(() => {
        let items = [];
        document.querySelectorAll(".Nv2PK").forEach((el) => {
            let name = el.querySelector(".qBF1Pd")?.textContent.trim();
            let phone = el.querySelector(".UsdlK")?.textContent.trim();
            if (name && phone) {
                items.push({ name, phone });
            }
        });
        return items;
    });

    console.log(`Scraped ${finalResults.length} coaches in total.`);

    if (finalResults.length === 0) {
        console.log("⚠️ No data found. Check Google Maps page structure.");
        return;
    }

    // Save data to CSV
    const csv = parse(finalResults);
    fs.writeFileSync("coachesP.csv", csv, "utf8");
    console.log("✅ Data saved to coaches.csv");

    await browser.close();
}

scrapeGoogleMaps();

