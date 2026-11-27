import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';

const dbConfig = {
  host: process.env.MYSQL_HOST || 'localhost',
  port: Number(process.env.MYSQL_PORT) || 3306,
  user: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || 'root',
};

async function main() {
  console.log('Connecting to MySQL...');
  const connection = await mysql.createConnection(dbConfig);

  console.log('Creating database make_your_wish_db if not exists...');
  await connection.query('CREATE DATABASE IF NOT EXISTS make_your_wish_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;');
  await connection.query('USE make_your_wish_db;');

  console.log('Creating tables...');

  // Users table
  await connection.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      email VARCHAR(191) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      phone VARCHAR(20),
      role ENUM('user', 'admin') DEFAULT 'user',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB;
  `);

  // Products table
  await connection.query(`
    CREATE TABLE IF NOT EXISTS products (
      id VARCHAR(64) PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      slug VARCHAR(255) NOT NULL,
      tagline VARCHAR(255),
      price INT NOT NULL,
      original_price INT NOT NULL,
      rating DECIMAL(3, 1) DEFAULT 4.9,
      reviews_count INT DEFAULT 128,
      stock_units INT DEFAULT 100,
      badge VARCHAR(64),
      description TEXT,
      details_json JSON,
      images_json JSON,
      is_featured BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB;
  `);

  // Orders table
  await connection.query(`
    CREATE TABLE IF NOT EXISTS orders (
      id INT AUTO_INCREMENT PRIMARY KEY,
      order_number VARCHAR(64) NOT NULL UNIQUE,
      user_id INT NULL,
      customer_name VARCHAR(150) NOT NULL,
      customer_email VARCHAR(191) NOT NULL,
      customer_phone VARCHAR(20) NOT NULL,
      shipping_address TEXT NOT NULL,
      city VARCHAR(100) NOT NULL,
      state VARCHAR(100) NOT NULL,
      postal_code VARCHAR(20) NOT NULL,
      subtotal INT NOT NULL,
      discount INT DEFAULT 0,
      total_amount INT NOT NULL,
      payment_method VARCHAR(50) DEFAULT 'cod',
      payment_status ENUM('pending', 'paid', 'failed') DEFAULT 'pending',
      order_status ENUM('confirmed', 'inscribing_wish', 'shipped', 'delivered', 'cancelled') DEFAULT 'confirmed',
      custom_wish TEXT,
      wish_tag VARCHAR(100),
      tracking_number VARCHAR(100),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX (customer_email),
      INDEX (order_number)
    ) ENGINE=InnoDB;
  `);

  // Order Items table
  await connection.query(`
    CREATE TABLE IF NOT EXISTS order_items (
      id INT AUTO_INCREMENT PRIMARY KEY,
      order_id INT NOT NULL,
      product_id VARCHAR(64) NOT NULL,
      product_name VARCHAR(255) NOT NULL,
      price INT NOT NULL,
      quantity INT NOT NULL,
      image_url VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
    ) ENGINE=InnoDB;
  `);

  // Reviews table
  await connection.query(`
    CREATE TABLE IF NOT EXISTS reviews (
      id INT AUTO_INCREMENT PRIMARY KEY,
      product_id VARCHAR(64),
      author_name VARCHAR(150) NOT NULL,
      city VARCHAR(100),
      rating INT DEFAULT 5,
      title VARCHAR(255),
      comment TEXT NOT NULL,
      wish_highlight VARCHAR(255),
      verified_purchase BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB;
  `);

  // Site Settings table
  await connection.query(`
    CREATE TABLE IF NOT EXISTS site_settings (
      setting_key VARCHAR(100) PRIMARY KEY,
      setting_value TEXT NOT NULL,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB;
  `);

  console.log('Seeding initial admin user...');
  const salt = await bcrypt.genSalt(10);
  const adminPasswordHash = await bcrypt.hash('admin123', salt);
  const userPasswordHash = await bcrypt.hash('user123', salt);

  await connection.query(`
    INSERT INTO users (name, email, password_hash, phone, role)
    VALUES ('Master Admin', 'admin@makeyourwish.com', ?, '+91 9876543210', 'admin')
    ON DUPLICATE KEY UPDATE name='Master Admin', role='admin', password_hash=VALUES(password_hash);
  `, [adminPasswordHash]);

  await connection.query(`
    INSERT INTO users (name, email, password_hash, phone, role)
    VALUES ('Aarav Sharma', 'user@example.com', ?, '+91 9123456789', 'user')
    ON DUPLICATE KEY UPDATE name='Aarav Sharma';
  `, [userPasswordHash]);

  console.log('Seeding products...');
  const products = [
    {
      id: 'make-your-wish-sky-lantern',
      name: 'MAKE YOUR WISH — Celestial Sky Lantern',
      slug: 'make-your-wish-sky-lantern',
      tagline: 'Individual Celebration Edition',
      price: 1499,
      original_price: 1999,
      rating: 4.9,
      reviews_count: 486,
      stock_units: 120,
      badge: 'Best Seller',
      description: 'A hand-crafted sky lantern created specifically for New Year midnight wish release. Constructed with certified flame-retardant ivory rice paper, lightweight organic bamboo ribs, and a drip-free organic beeswax fuel cell. Includes our custom golden wish inscription service.',
      details_json: JSON.stringify([
        { label: 'Material', value: '100% Biodegradable Ivory Rice Paper & Organic Bamboo' },
        { label: 'Dimensions', value: 'Height 85 cm · Flight Diameter 45 cm' },
        { label: 'Fuel Cell', value: 'Clean-burning Non-drip Wax Cell (10-14 min gentle ascent)' },
        { label: 'Wish Inscription', value: 'Hand-inscribed or Printed Gold Lettering on Lantern Wing' },
        { label: 'Safety Rating', value: 'DIN 4102-B1 Flame Retardant Certified & Wire-Free' }
      ]),
      images_json: JSON.stringify([
        { src: '/images/product-1.png', alt: 'Ivory sky lantern glowing warmly against midnight sky' },
        { src: '/images/product-2.png', alt: 'Close-up of golden textured rice paper and bamboo weave' },
        { src: '/images/product-3.png', alt: 'Sky lantern illuminated near tranquil waters' }
      ]),
      is_featured: true,
    },
    {
      id: 'twin-star-duo-lantern',
      name: 'Twin Star Duo — Couple & Bond Edition',
      slug: 'twin-star-duo-lantern',
      tagline: 'Pack of 2 Matching Sky Lanterns',
      price: 2499,
      original_price: 3499,
      rating: 5.0,
      reviews_count: 312,
      stock_units: 85,
      badge: 'Couple Favorite',
      description: 'Double the wonder for you and your special partner or loved one. Includes two harmonized celestial lanterns, dual calligraphy wish slips, and paired lighting wicks to release together as one countdown reaches zero.',
      details_json: JSON.stringify([
        { label: 'Quantity', value: '2 Matching Celestial Sky Lanterns' },
        { label: 'Material', value: 'Golden-rimmed ivory rice paper with bamboo weave' },
        { label: 'Included Gift', value: 'Pair of Gold Metallic Wish Markers & Velvet Keepsake Pouch' },
        { label: 'Safety Rating', value: 'Wire-free, eco-safe & 100% biodegradable' }
      ]),
      images_json: JSON.stringify([
        { src: '/images/product-2.png', alt: 'Twin lanterns glowing side by side' },
        { src: '/images/product-1.png', alt: 'Lantern glowing against midnight black' },
        { src: '/images/product-3.png', alt: 'Lantern floating in harmony' }
      ]),
      is_featured: true,
    },
    {
      id: 'midnight-constellation-box',
      name: 'Midnight Constellation — Grand Family Box (Set of 5)',
      slug: 'midnight-constellation-box',
      tagline: 'Family & Group Gathering Box',
      price: 4999,
      original_price: 6999,
      rating: 4.9,
      reviews_count: 189,
      stock_units: 45,
      badge: 'Best Value',
      description: 'The ultimate New Year celebration experience for families and friend groups. Five individually sealed celestial lanterns, five custom wish inscriptions, a protective gift crate, and premium long-reach safety matchsticks.',
      details_json: JSON.stringify([
        { label: 'Quantity', value: '5 Individually Sealed Celestial Sky Lanterns' },
        { label: 'Accessories', value: '5 Custom Gold Wish Ribbons, 2 Metallic Calligraphy Pens' },
        { label: 'Packaging', value: 'Midnight Blue Deluxe Keepsake Rigid Gift Box' },
        { label: 'Delivery', value: 'Express Guaranteed Delivery before 31st December' }
      ]),
      images_json: JSON.stringify([
        { src: '/images/product-3.png', alt: 'Family celebration with multiple lanterns in night sky' },
        { src: '/images/product-1.png', alt: 'Grand celestial lantern glowing' },
        { src: '/images/product-2.png', alt: 'Detailed bamboo frame texture' }
      ]),
      is_featured: true,
    }
  ];

  for (const p of products) {
    await connection.query(`
      INSERT INTO products (id, name, slug, tagline, price, original_price, rating, reviews_count, stock_units, badge, description, details_json, images_json, is_featured)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        name=VALUES(name), tagline=VALUES(tagline), price=VALUES(price), original_price=VALUES(original_price),
        stock_units=VALUES(stock_units), badge=VALUES(badge), description=VALUES(description),
        details_json=VALUES(details_json), images_json=VALUES(images_json);
    `, [p.id, p.name, p.slug, p.tagline, p.price, p.original_price, p.rating, p.reviews_count, p.stock_units, p.badge, p.description, p.details_json, p.images_json, p.is_featured]);
  }

  console.log('Seeding verified customer reviews...');
  const reviews = [
    {
      product_id: 'make-your-wish-sky-lantern',
      author_name: 'Priyanka & Siddharth Roy',
      city: 'Mumbai',
      rating: 5,
      title: 'Unbelievably magical! The quality is genuine luxury.',
      comment: 'We wrote our dream for our new home on the lantern. The paper is thick, flame resistant, and rose so gracefully without smoke or wobble. When it ascended into the midnight sky, it truly felt divine. Delivered in 2 days in flawless packaging.',
      wish_highlight: 'May our new home be filled with laughter and endless blessings in 2027.',
    },
    {
      product_id: 'twin-star-duo-lantern',
      author_name: 'Rohan Deshmukh',
      city: 'Bengaluru',
      rating: 5,
      title: 'Real craftsmanship. Far superior to cheap market lanterns.',
      comment: 'Last year I bought cheap ones from local market and they tore easily. MAKE YOUR WISH lanterns are in a completely different league — pure organic bamboo, zero wire to harm birds, and the gold lettering of my wish was printed so beautifully!',
      wish_highlight: 'A year of inner calm, good health for my parents, and breakthrough career growth.',
    },
    {
      product_id: 'midnight-constellation-box',
      author_name: 'Dr. Ananya Sen',
      city: 'Kolkata',
      rating: 5,
      title: 'Our entire family was in tears of joy at midnight.',
      comment: 'Ordered the Constellation box for 5 of us. Everyone wrote their deepest personal wish. Lighting them together created an unforgettable memory. The customer support even called to verify our wish spellings. 10/10 recommend!',
      wish_highlight: 'Healing for the world, strength for our patients, and togetherness forever.',
    },
    {
      product_id: 'make-your-wish-sky-lantern',
      author_name: 'Kabir Varma',
      city: 'Delhi NCR',
      rating: 5,
      title: 'Eco-safe and safe flame. Perfect New Year tradition.',
      comment: 'I was hesitant about environmental safety, but their wire-free biodegradable rice paper and organic wax fuel gave me full peace of mind. Beautiful flight time of nearly 12 minutes.',
      wish_highlight: 'May 2027 bring courage to pursue what my heart truly loves.',
    }
  ];

  await connection.query('DELETE FROM reviews;');
  for (const r of reviews) {
    await connection.query(`
      INSERT INTO reviews (product_id, author_name, city, rating, title, comment, wish_highlight, verified_purchase)
      VALUES (?, ?, ?, ?, ?, ?, ?, TRUE);
    `, [r.product_id, r.author_name, r.city, r.rating, r.title, r.comment, r.wish_highlight]);
  }

  console.log('Seeding site settings...');
  const defaultSettings = [
    { key: 'announcement_bar', value: '✨ New Year 2027 Batch Open: Guaranteed Express Delivery before Dec 31 across India | Free Gold Wish Inscription' },
    { key: 'target_new_year_date', value: '2027-01-01T00:00:00' },
    { key: 'express_delivery_cutoff', value: 'December 28, 2026' },
    { key: 'support_phone', value: '+91 98765 43210' },
    { key: 'support_email', value: 'care@makeyourwish.com' },
    { key: 'wishes_count_counter', value: '18492' }
  ];

  for (const s of defaultSettings) {
    await connection.query(`
      INSERT INTO site_settings (setting_key, setting_value)
      VALUES (?, ?)
      ON DUPLICATE KEY UPDATE setting_value=VALUES(setting_value);
    `, [s.key, s.value]);
  }

  // Sample initial order so admin dashboard has real data to display
  const [existingOrders] = await connection.query('SELECT COUNT(*) as cnt FROM orders;');
  if (existingOrders[0].cnt === 0) {
    console.log('Seeding initial demo order for admin review...');
    const [result] = await connection.query(`
      INSERT INTO orders (
        order_number, user_id, customer_name, customer_email, customer_phone,
        shipping_address, city, state, postal_code, subtotal, discount, total_amount,
        payment_method, payment_status, order_status, custom_wish, wish_tag, tracking_number
      ) VALUES (
        'MYW-2027-8910', 2, 'Aarav Sharma', 'user@example.com', '+91 9123456789',
        'Flat 402, Lotus Tower, Indiranagar', 'Bengaluru', 'Karnataka', '560038',
        2499, 0, 2499, 'upi', 'paid', 'inscribing_wish',
        'May this New Year bring abundant health to my parents, peace in our home, and success in our new venture.',
        'Family & Prosperity', 'DEL-EXP-992144'
      );
    `);
    const orderId = result.insertId;
    await connection.query(`
      INSERT INTO order_items (order_id, product_id, product_name, price, quantity, image_url)
      VALUES (?, 'twin-star-duo-lantern', 'Twin Star Duo — Couple & Bond Edition', 2499, 1, '/images/product-2.png');
    `, [orderId]);
  }

  console.log('Database initialization and seeding completed successfully!');
  await connection.end();
}

main().catch(err => {
  console.error('Database initialization failed:', err);
  process.exit(1);
});
