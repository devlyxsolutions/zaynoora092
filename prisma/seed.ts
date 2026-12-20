const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  // 1. Create Super Admin User
  const email = 'admin@zaynoora.store';
  const password = await bcrypt.hash('admin123', 10);

  const admin = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      name: 'Zaynoora Admin',
      password,
      role: 'SUPER_ADMIN',
    },
  });
  console.log('Super Admin ready:', admin.email);

  // 2. Store Settings
  await prisma.storeSetting.upsert({
    where: { id: 'global' },
    update: { pickupLocation: 'Zaynoora Organic Studio, Gulberg III, Lahore, Pakistan' },
    create: {
      id: 'global',
      pickupLocation: 'Zaynoora Organic Studio, Gulberg III, Lahore, Pakistan',
    },
  });

  // 3. Default Nav Menu Items
  const navCount = await prisma.navMenuItem.count();
  if (navCount === 0) {
    await prisma.navMenuItem.createMany({
      data: [
        { label: 'Home', url: '/', sortOrder: 0, isVisible: true },
        { label: 'Products', url: '/shop', sortOrder: 1, isVisible: true },
        { label: 'About', url: '/about', sortOrder: 2, isVisible: true },
        { label: 'Blog', url: '/blog', sortOrder: 3, isVisible: true },
        { label: 'Contact', url: '/contact', sortOrder: 4, isVisible: true },
      ],
    });
  }

  // 4. Organic Categories
  const categoryDefs = [
    {
      name: 'Extra Virgin Olive Oil',
      slug: 'extra-virgin-olive-oil',
      description: '100% pure, first cold-pressed Extra Virgin Olive Oil packed in dark UV-protective glass.',
      imageUrl: '/images/hero-olive-oil.jpg',
      isVisible: true,
      isFeaturedOnHome: true,
      showAsProductRow: true,
      productRowOrder: 0,
      showInMegaMenu: true,
      sortOrder: 0,
    },
    {
      name: 'Cold-Pressed Oils',
      slug: 'cold-pressed-oils',
      description: 'Unrefined botanical oils — Sweet Almond, Black Seed (Kalonji), and Golden Mustard.',
      imageUrl: '/images/botanical-oils.jpg',
      isVisible: true,
      isFeaturedOnHome: true,
      showAsProductRow: true,
      productRowOrder: 1,
      showInMegaMenu: true,
      sortOrder: 1,
    },
    {
      name: 'Organic Honey & Pantry',
      slug: 'organic-honey-pantry',
      description: 'Raw wildflower honey and clean organic pantry staples free from additives.',
      imageUrl: '/images/organic-wellness-set.jpg',
      isVisible: true,
      isFeaturedOnHome: true,
      showAsProductRow: true,
      productRowOrder: 2,
      showInMegaMenu: true,
      sortOrder: 2,
    },
    {
      name: 'Natural Skincare',
      slug: 'natural-skincare',
      description: 'Pure olive oil Castile soaps and chemical-free nourishing botanical oils for skin & hair.',
      imageUrl: '/images/organic-wellness-set.jpg',
      isVisible: true,
      isFeaturedOnHome: true,
      showAsProductRow: false,
      productRowOrder: 3,
      showInMegaMenu: true,
      sortOrder: 3,
    },
    {
      name: 'Gift & Value Bundles',
      slug: 'gift-bundles',
      description: 'Curated organic wellness gift boxes and family value packs.',
      imageUrl: '/images/hero-olive-oil.jpg',
      isVisible: true,
      isFeaturedOnHome: true,
      showAsProductRow: false,
      productRowOrder: 4,
      showInMegaMenu: true,
      sortOrder: 4,
    },
  ];

  const categories = Object.create(null);
  for (const cat of categoryDefs) {
    const record = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: cat,
      create: cat,
    });
    categories[cat.slug] = record;
  }

  // 5. Organic Products (including exact Zaynoora.store Extra Virgin Olive Oil sizes & pricing)
  const existingProductCount = await prisma.product.count();
  if (existingProductCount === 0) {
    // Flagship product from zaynoora.store (250ml, 500ml, 1L)
    await prisma.product.create({
      data: {
        name: 'Zaynoora Extra Virgin Olive Oil',
        description: `<p><strong>100% Authentic, First Cold-Pressed Extra Virgin Olive Oil</strong> from Zaynoora Olive.</p>
<ul>
  <li><strong>First Cold-Pressed &amp; Unrefined:</strong> Mechanically pressed without heat or chemical solvents, retaining natural polyphenols, Vitamin E, and heart-healthy monounsaturated fats.</li>
  <li><strong>Low Acidity &amp; Fresh Aroma:</strong> Crisp, fruity aroma with a clean peppery finish confirming genuine purity.</li>
  <li><strong>Dark Glass UV Protection:</strong> Sealed in dark glass bottles to shield delicate antioxidants from sunlight and preserve freshness.</li>
  <li><strong>Multi-Purpose Purity:</strong> Ideal for everyday cooking (parathas, eggs, light sautéing), salad &amp; pasta dressings, bread dipping, and natural skin/hair nourishment.</li>
</ul>`,
        price: 2350,
        baseSize: '250 ml',
        imageUrl: '/images/hero-olive-oil.jpg',
        isFeatured: true,
        isVisible: true,
        isPickupAvailable: true,
        metaTitle: 'Zaynoora Extra Virgin Olive Oil (250ml / 500ml / 1L) | First Cold-Pressed',
        metaDescription: 'Buy 100% pure first cold-pressed Zaynoora Extra Virgin Olive Oil in dark glass bottles (250ml, 500ml, 1 Liter). Rich in polyphenols and antioxidants.',
        hashtags: '#ZaynooraOlive, #ExtraVirginOliveOil, #ColdPressed, #OrganicPakistan',
        imageAltText: 'Zaynoora Extra Virgin Olive Oil in dark glass bottle',
        categories: {
          connect: [{ id: categories['extra-virgin-olive-oil'].id }],
        },
        sizes: {
          create: [
            { name: '500 ml (Value Bottle)', priceModifier: 3450 },
            { name: '1 Liter (Family Bottle)', priceModifier: 4850 },
          ],
        },
        flavors: {
          create: [
            { name: 'Pure Unrefined (Original)', priceModifier: 0, isActive: true },
          ],
        },
      },
    });

    await prisma.product.create({
      data: {
        name: 'Zaynoora Extra Virgin Olive Oil — 500 ml Kitchen Edition',
        description: `<p>Our popular <strong>500 ml dark glass bottle</strong> of Zaynoora First Cold-Pressed Extra Virgin Olive Oil — sized perfectly for daily kitchen use, salad dressings, and healthy breakfast preparation.</p>
<p><em>50% Launch Offer: Rs. 3,450 (Regular Rs. 6,900)</em></p>`,
        price: 3450,
        baseSize: '500 ml',
        imageUrl: '/images/hero-olive-oil.jpg',
        isFeatured: true,
        isVisible: true,
        isPickupAvailable: true,
        categories: {
          connect: [{ id: categories['extra-virgin-olive-oil'].id }],
        },
      },
    });

    await prisma.product.create({
      data: {
        name: 'Zaynoora Extra Virgin Olive Oil — 1 Liter Family Pack',
        description: `<p>Maximum value <strong>1 Liter dark glass bottle</strong> of 100% pure, low-acidity Extra Virgin Olive Oil for families prioritizing daily heart health, clean cooking, and holistic wellness.</p>
<p><em>50% Launch Offer: Rs. 4,850 (Regular Rs. 9,700)</em></p>`,
        price: 4850,
        baseSize: '1 Liter',
        imageUrl: '/images/hero-olive-oil.jpg',
        isFeatured: true,
        isVisible: true,
        isPickupAvailable: true,
        categories: {
          connect: [
            { id: categories['extra-virgin-olive-oil'].id },
            { id: categories['gift-bundles'].id },
          ],
        },
      },
    });

    await prisma.product.create({
      data: {
        name: 'Organic Cold-Pressed Sweet Almond Oil (Badam Rogan)',
        description: `<p>100% pure, wood-pressed sweet almond oil rich in Vitamin E and essential fatty acids. Gentle enough for baby massage, facial hydration, hair nourishment, and daily wellness.</p>`,
        price: 1850,
        baseSize: '100 ml',
        imageUrl: '/images/botanical-oils.jpg',
        isFeatured: true,
        isVisible: true,
        isPickupAvailable: true,
        categories: {
          connect: [
            { id: categories['cold-pressed-oils'].id },
            { id: categories['natural-skincare'].id },
          ],
        },
        sizes: {
          create: [{ name: '250 ml', priceModifier: 3200 }],
        },
      },
    });

    await prisma.product.create({
      data: {
        name: 'Organic Cold-Pressed Black Seed Oil (Kalonji)',
        description: `<p>Unrefined first-press Nigella Sativa (Kalonji) oil rich in natural Thymoquinone. Supports immunity, digestion, scalp strength, and daily vitality.</p>`,
        price: 1650,
        baseSize: '100 ml',
        imageUrl: '/images/botanical-oils.jpg',
        isFeatured: false,
        isVisible: true,
        isPickupAvailable: true,
        categories: {
          connect: [{ id: categories['cold-pressed-oils'].id }],
        },
        sizes: {
          create: [{ name: '250 ml', priceModifier: 2950 }],
        },
      },
    });

    await prisma.product.create({
      data: {
        name: 'Organic Cold-Pressed Golden Mustard Oil (Kachi Ghani)',
        description: `<p>Traditional slow cold-pressed Kachi Ghani mustard oil with authentic pungent aroma. Chemical-free, unbleached, and ideal for traditional South Asian cooking and hair care.</p>`,
        price: 1450,
        baseSize: '500 ml',
        imageUrl: '/images/botanical-oils.jpg',
        isFeatured: false,
        isVisible: true,
        isPickupAvailable: true,
        categories: {
          connect: [{ id: categories['cold-pressed-oils'].id }],
        },
        sizes: {
          create: [{ name: '1 Liter', priceModifier: 2650 }],
        },
      },
    });

    await prisma.product.create({
      data: {
        name: 'Raw Organic Wildflower & Sidr Honey',
        description: `<p>Unheated, raw, unfiltered honey harvested from wild mountain flora. Packed with natural enzymes, trace minerals, and rich floral notes — zero added sugar.</p>`,
        price: 2600,
        baseSize: '500 g',
        imageUrl: '/images/organic-wellness-set.jpg',
        isFeatured: false,
        isVisible: true,
        isPickupAvailable: true,
        categories: {
          connect: [{ id: categories['organic-honey-pantry'].id }],
        },
        sizes: {
          create: [{ name: '1 kg Jar', priceModifier: 4900 }],
        },
      },
    });

    await prisma.product.create({
      data: {
        name: 'Artisan Cold-Pressed Olive Oil Castile Soap',
        description: `<p>Handcrafted cold-process organic bar soap made with Zaynoora Extra Virgin Olive Oil. Deeply moisturizing, sulfate-free, and soothing for sensitive skin.</p>`,
        price: 650,
        baseSize: 'Single Bar (120g)',
        imageUrl: '/images/organic-wellness-set.jpg',
        isFeatured: false,
        isVisible: true,
        isPickupAvailable: true,
        categories: {
          connect: [
            { id: categories['natural-skincare'].id },
            { id: categories['organic-honey-pantry'].id },
          ],
        },
        sizes: {
          create: [{ name: 'Pack of 3 Bars', priceModifier: 1750 }],
        },
      },
    });

    await prisma.product.create({
      data: {
        name: 'Zaynoora Pure Organic Wellness Trio Bundle',
        description: `<p>A complete organic home essentials bundle featuring <strong>500 ml Extra Virgin Olive Oil</strong>, <strong>500 g Raw Wildflower Honey</strong>, and an <strong>Artisan Olive Oil Soap Bar</strong> — ideal for gifting or healthy family living.</p>`,
        price: 6200,
        baseSize: 'Complete 3-Piece Set',
        imageUrl: '/images/organic-wellness-set.jpg',
        isFeatured: false,
        isVisible: true,
        isPickupAvailable: true,
        isPhotoCake: true,
        categories: {
          connect: [{ id: categories['gift-bundles'].id }],
        },
      },
    });
  }

  // 6. Organic Blog Posts
  const blogCount = await prisma.blogPost.count();
  if (blogCount === 0) {
    await prisma.blogPost.createMany({
      data: [
        {
          title: 'Why First Cold-Pressed Extra Virgin Olive Oil Matters',
          slug: 'first-cold-pressed-olive-oil',
          excerpt: 'Learn how cold mechanical extraction preserves natural polyphenols, antioxidants, and heart-healthy fats.',
          content: '<p>True Extra Virgin Olive Oil is extracted purely by mechanical cold pressing without chemical solvents or high heat. This gentle process protects delicate polyphenols, Vitamin E, and monounsaturated fatty acids that support heart health and daily vitality.</p><p>At Zaynoora Olive, every batch is bottled in dark UV-protective glass so the crisp aroma and nutrients stay intact from grove to kitchen.</p>',
          coverImage: '/images/hero-olive-oil.jpg',
          metaTitle: 'Why First Cold-Pressed Extra Virgin Olive Oil Matters | Zaynoora',
          metaDescription: 'Discover why cold-pressed Extra Virgin Olive Oil in dark glass retains maximum polyphenols and freshness.',
          isPublished: true,
          publishedAt: new Date(),
          authorId: admin.id,
        },
        {
          title: '5 Daily Uses of Zaynoora Olive Oil: Kitchen to Skincare',
          slug: 'daily-uses-olive-oil',
          excerpt: 'From wholesome breakfast parathas and fresh salad dressings to gentle overnight skin hydration.',
          content: '<p>Pure Extra Virgin Olive Oil is one of nature’s most versatile organic essentials. Drizzle it over warm bread or salads, use it for light everyday cooking, or apply a few drops to nourish dry skin and cuticles naturally.</p>',
          coverImage: '/images/botanical-oils.jpg',
          metaTitle: '5 Daily Uses of Zaynoora Olive Oil | Zaynoora',
          metaDescription: 'Explore culinary, wellness, and skincare uses of 100% pure Zaynoora Extra Virgin Olive Oil.',
          isPublished: true,
          publishedAt: new Date(),
          authorId: admin.id,
        },
        {
          title: 'How Dark Glass Bottles Protect Olive Oil Freshness',
          slug: 'dark-glass-freshness',
          excerpt: 'Exposure to UV light degrades antioxidants in pure oils. See why packaging in dark glass makes a real difference.',
          content: '<p>Light and oxygen are the biggest enemies of unrefined organic oils. Clear plastic or clear glass allows UV rays to oxidize polyphenols rapidly. Dark tinted glass blocks harmful light and keeps your Extra Virgin Olive Oil vibrant and nutrient-rich.</p>',
          coverImage: '/images/organic-wellness-set.jpg',
          metaTitle: 'How Dark Glass Bottles Protect Pure Olive Oil | Zaynoora',
          metaDescription: 'Learn why Zaynoora packs every 250ml, 500ml, and 1L olive oil bottle in dark UV-protective glass.',
          isPublished: true,
          publishedAt: new Date(),
          authorId: admin.id,
        },
      ],
    });
  }

  console.log('Zaynoora Olive organic database seeded successfully.');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
