const fs = require('fs');

const markdownContent = fs.readFileSync('C:\\Users\\Prime\\.gemini\\antigravity\\brain\\6967c3e6-dcd0-41e5-9e87-c07adbd8db3f\\.system_generated\\steps\\89\\content.md', 'utf8');

const regex = /window\.q_atc_products\["\d+"\]\s*=\s*({.*?});/g;
const products = [];
let match;
while ((match = regex.exec(markdownContent)) !== null) {
    try {
        const product = JSON.parse(match[1]);
        products.push({
            id: product.id,
            title: product.title,
            price: product.price / 100, // Assuming price is in cents/paise
            image: product.featured_image ? product.featured_image.split('?')[0] : '', // Get base image URL
            url: `https://www.wearcomet.com/products/${product.handle}`,
            description: product.description.replace(/<[^>]*>?/gm, '').trim().substring(0, 150) + '...'
        });
    } catch(e) { console.error(e) }
}

fs.writeFileSync('C:\\Users\\Prime\\Desktop\\react project\\shoe-hub\\src\\data\\products.json', JSON.stringify(products, null, 2));
console.log(`Parsed ${products.length} products.`);
