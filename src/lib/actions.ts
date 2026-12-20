"use server"; 

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireRole, ALL_ADMIN_ROLES, MANAGER_ROLES } from "@/lib/auth-guard";

// ─────────────────────────────────────────────────────────────────────────────
// Categories
// ─────────────────────────────────────────────────────────────────────────────

export async function createCategory(formData: FormData) {
  await requireRole(MANAGER_ROLES);

  const name = formData.get("name") as string;
  const imageUrl = formData.get("imageUrl") as string | null;
  const isVisible = formData.get("isVisible") === "true";
  const isFeaturedOnHome = formData.get("isFeaturedOnHome") === "true";
  const description = formData.get("description") as string | null;
  const productIds = formData.getAll("productIds") as string[];

  if (!name) throw new Error("Category name is required.");

  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const count = await prisma.category.count();

  await prisma.category.create({
    data: { 
      name, 
      slug, 
      description: description || null, 
      imageUrl: imageUrl || null, 
      isVisible, 
      isFeaturedOnHome, 
      sortOrder: count,
      products: { connect: productIds.map(id => ({ id })) }
    },
  });

  revalidatePath("/dashboard/categories");
  revalidatePath("/");
  redirect("/dashboard/categories");
}

export async function updateCategory(id: string, formData: FormData) {
  await requireRole(MANAGER_ROLES);

  const name = formData.get("name") as string;
  const imageUrl = formData.get("imageUrl") as string | null;
  const isVisible = formData.get("isVisible") === "true";
  const isFeaturedOnHome = formData.get("isFeaturedOnHome") === "true";
  const description = formData.get("description") as string | null;
  const productIds = formData.getAll("productIds") as string[];

  if (!name) throw new Error("Category name is required.");

  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  await prisma.category.update({
    where: { id },
    data: { 
      name, 
      slug, 
      description: description || null, 
      imageUrl: imageUrl || null, 
      isVisible, 
      isFeaturedOnHome,
      products: { set: productIds.map(id => ({ id })) }
    },
  });

  revalidatePath("/dashboard/categories");
  revalidatePath("/");
  redirect("/dashboard/categories");
}

export async function deleteCategory(id: string) {
  await requireRole(MANAGER_ROLES);

  await prisma.category.delete({ where: { id } });
  revalidatePath("/dashboard/categories");
  revalidatePath("/");
}

export async function updateCategoriesOrder(orderedIds: string[]) {
  await requireRole(MANAGER_ROLES);

  try {
    // Update categories sequentially or with a transaction
    // Using a transaction ensures all or nothing
    await prisma.$transaction(
      orderedIds.map((id, index) =>
        prisma.category.update({
          where: { id },
          data: { sortOrder: index },
        })
      )
    );

    revalidatePath("/dashboard/categories");
    revalidatePath("/shop");
    revalidatePath("/");
  } catch (error: any) {
    console.error("Failed to update category order:", error);
    throw new Error("Failed to update category order");
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Products
// ─────────────────────────────────────────────────────────────────────────────

export async function getAccessories() {
  const accessories = await prisma.product.findMany({
    where: {
      isVisible: true,
      categories: {
        some: {
          OR: [
            { name: { contains: "Pantry", mode: "insensitive" } },
            { name: { contains: "Skincare", mode: "insensitive" } },
          ]
        }
      }
    },
    take: 4,
    include: {
      categories: true,
      sizes: true,
      flavors: true,
    }
  });
  return accessories;
}

export async function createProduct(formData: FormData) {
  await requireRole(ALL_ADMIN_ROLES);

  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const priceStr = formData.get("price") as string;
  const categoryIdsStr = formData.get("categoryIds") as string;
  const isFeatured = formData.get("isFeatured") === "true";
  const isVisible = formData.get("isVisible") !== "false";
  const isPhotoCake = formData.get("isPhotoCake") === "true";
  const isCustomAssortment = formData.get("isCustomAssortment") === "true";
  const customPiecePrice = parseFloat(formData.get("customPiecePrice") as string) || 0;
  
  const sizesStr = formData.get("sizes") as string;
  const flavorsStr = formData.get("flavors") as string;
  const tiersStr = formData.get("tiers") as string;
  const imagesStr = formData.get("images") as string;
  const metaTitle = formData.get("metaTitle") as string;
  const metaDescription = formData.get("metaDescription") as string;
  const hashtags = formData.get("hashtags") as string;
  const imageAltText = formData.get("imageAltText") as string;

  const categoryIds = categoryIdsStr ? JSON.parse(categoryIdsStr) : [];

  if (!name || !description || !priceStr || categoryIds.length === 0) {
    throw new Error("Name, description, price, and at least one category are required.");
  }

  const sizes = sizesStr ? JSON.parse(sizesStr) : [];
  const flavors = flavorsStr ? JSON.parse(flavorsStr) : [];
  const tiers = tiersStr ? JSON.parse(tiersStr) : [];
  const images = imagesStr ? JSON.parse(imagesStr) : [];
  
  const quantityOptionsStr = formData.get("quantityOptions") as string;
  const quantityOptions = quantityOptionsStr ? JSON.parse(quantityOptionsStr) : [];
  
  let featuredImageUrl = formData.get("featuredImage") as string;
  if (!featuredImageUrl && images.length > 0) {
    featuredImageUrl = images[0].url;
  }

  await prisma.product.create({
    data: {
      name,
      description,
      price: parseFloat(priceStr),
      categories: { connect: categoryIds.map((id: string) => ({ id })) },
      imageUrl: featuredImageUrl || null,
      isFeatured,
      isVisible,
      isPhotoCake,
      isCustomAssortment,
      customPiecePrice,
      isPickupAvailable: formData.get("isPickupAvailable") === "true",
      baseSize: formData.get("baseSize") as string || null,
      metaTitle,
      metaDescription,
      hashtags,
      imageAltText,
      sizes: { create: sizes.map((s: any) => ({ name: s.name, priceModifier: s.priceModifier })) },
      flavors: { create: flavors.map((f: any) => ({ name: f.name, priceModifier: f.priceModifier || 0, isActive: f.isActive !== false })) },
      tiers: { 
        create: tiers.map((t: any) => ({ 
          name: t.name, 
          flavors: { create: t.flavors.map((f: any) => ({ name: f.name })) } 
        })) 
      },
      quantityOptions: { create: quantityOptions.map((q: any) => ({ name: q.name, priceModifier: q.priceModifier })) },
      images: { create: images.map((i: any) => ({ url: i.url, altText: i.altText })) },
    },
  });

  revalidatePath("/dashboard/products");
  revalidatePath("/");
  redirect("/dashboard/products");
}

export async function updateProduct(id: string, formData: FormData) {
  await requireRole(ALL_ADMIN_ROLES);

  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const priceStr = formData.get("price") as string;
  const categoryIdsStr = formData.get("categoryIds") as string;
  const isFeatured = formData.get("isFeatured") === "true";
  const isVisible = formData.get("isVisible") !== "false";
  const isPhotoCake = formData.get("isPhotoCake") === "true";
  const isCustomAssortment = formData.get("isCustomAssortment") === "true";
  const customPiecePrice = parseFloat(formData.get("customPiecePrice") as string) || 0;

  const sizesStr = formData.get("sizes") as string;
  const flavorsStr = formData.get("flavors") as string;
  const tiersStr = formData.get("tiers") as string;
  const imagesStr = formData.get("images") as string;
  const metaTitle = formData.get("metaTitle") as string;
  const metaDescription = formData.get("metaDescription") as string;
  const hashtags = formData.get("hashtags") as string;
  const imageAltText = formData.get("imageAltText") as string;

  const categoryIds = categoryIdsStr ? JSON.parse(categoryIdsStr) : [];

  if (!name || !description || !priceStr || categoryIds.length === 0) {
    throw new Error("Name, description, price, and at least one category are required.");
  }

  const sizes = sizesStr ? JSON.parse(sizesStr) : [];
  const flavors = flavorsStr ? JSON.parse(flavorsStr) : [];
  const tiers = tiersStr ? JSON.parse(tiersStr) : [];
  const images = imagesStr ? JSON.parse(imagesStr) : [];
  
  const quantityOptionsStr = formData.get("quantityOptions") as string;
  const quantityOptions = quantityOptionsStr ? JSON.parse(quantityOptionsStr) : [];
  
  let featuredImageUrl = formData.get("featuredImage") as string;
  if (!featuredImageUrl && images.length > 0) {
    featuredImageUrl = images[0].url;
  }

  // For updates, we delete existing relations and recreate them for simplicity
  await prisma.productSize.deleteMany({ where: { productId: id } });
  await prisma.productFlavor.deleteMany({ where: { productId: id } });
  await prisma.productTierFlavor.deleteMany({ where: { tier: { productId: id } } });
  await prisma.productTier.deleteMany({ where: { productId: id } });
  await prisma.productQuantityOption.deleteMany({ where: { productId: id } });
  await prisma.productImage.deleteMany({ where: { productId: id } });

  await prisma.product.update({
    where: { id },
    data: {
      name,
      description,
      price: parseFloat(priceStr),
      categories: { set: categoryIds.map((id: string) => ({ id })) },
      imageUrl: featuredImageUrl || null,
      isFeatured,
      isVisible,
      isPhotoCake,
      isCustomAssortment,
      customPiecePrice,
      isPickupAvailable: formData.get("isPickupAvailable") === "true",
      baseSize: formData.get("baseSize") as string || null,
      metaTitle,
      metaDescription,
      hashtags,
      imageAltText,
      sizes: { create: sizes.map((s: any) => ({ name: s.name, priceModifier: s.priceModifier })) },
      flavors: { create: flavors.map((f: any) => ({ name: f.name, priceModifier: f.priceModifier || 0, isActive: f.isActive !== false })) },
      tiers: { 
        create: tiers.map((t: any) => ({ 
          name: t.name, 
          flavors: { create: t.flavors.map((f: any) => ({ name: f.name })) } 
        })) 
      },
      quantityOptions: { create: quantityOptions.map((q: any) => ({ name: q.name, priceModifier: q.priceModifier })) },
      images: { create: images.map((i: any) => ({ url: i.url, altText: i.altText })) },
    },
  });

  revalidatePath(`/product/${id}`);
  revalidatePath("/dashboard/products");
  revalidatePath("/");
  redirect("/dashboard/products");
}

export async function deleteProduct(id: string) {
  await requireRole(ALL_ADMIN_ROLES);
  await prisma.product.delete({ where: { id } });
  revalidatePath("/dashboard/products");
  revalidatePath("/");
}

export async function toggleFeatured(id: string, isFeatured: boolean) {
  await requireRole(ALL_ADMIN_ROLES);
  await prisma.product.update({ where: { id }, data: { isFeatured } });
  revalidatePath(`/product/${id}`);
  revalidatePath("/dashboard/products");
  revalidatePath("/");
}

export async function toggleProductVisibility(id: string, isVisible: boolean) {
  await requireRole(ALL_ADMIN_ROLES);
  await prisma.product.update({ where: { id }, data: { isVisible } });
  revalidatePath(`/product/${id}`);
  revalidatePath("/dashboard/products");
  revalidatePath("/");
}

// ─────────────────────────────────────────────────────────────────────────────
// Orders
// ─────────────────────────────────────────────────────────────────────────────

export async function createOrder(data: {
  customer: string;
  email: string;
  phone?: string | null;
  address?: string | null;
  notes?: string | null;
  orderType?: "Delivery" | "Pickup";
  deliveryArea?: "MajorCities" | "Nationwide";
  items: {
    productId: string;
    quantity: number;
    size?: string | null;
    flavor?: string | null;
    quantityOption?: string | null;
    photoUrl?: string | null;
  }[];
}) {
  try {
    if (!data.items || data.items.length === 0) {
      throw new Error("Your cart is empty.");
    }

    const productIds = Array.from(new Set(data.items.map((i) => i.productId)));
    const existingProducts = await prisma.product.findMany({
      where: { id: { in: productIds }, isVisible: true },
      include: {
        sizes: true,
        flavors: true,
        quantityOptions: true,
      },
    });

    if (existingProducts.length !== productIds.length) {
      throw new Error("One or more items in your cart are no longer available. Please clear your cart and add them again.");
    }

    const productMap = new Map(existingProducts.map((p) => [p.id, p]));

    const verifiedItems = data.items.map((item) => {
      const product = productMap.get(item.productId);
      if (!product) {
        throw new Error("Product not found.");
      }

      const qty = Math.floor(Number(item.quantity));
      if (!Number.isFinite(qty) || qty < 1) {
        throw new Error(`Invalid quantity for ${product.name}.`);
      }

      const activeFlavors = product.flavors.filter((f) => f.isActive);
      let unitPrice = product.price;

      if (product.isCustomAssortment && item.size?.startsWith("Custom Box (") && item.flavor) {
        const parts = item.flavor.split(",").map((s) => s.trim()).filter(Boolean);
        let customTotal = 0;
        for (const part of parts) {
          const match = part.match(/^(\d+)x\s+(.+)$/);
          if (match) {
            const boxQty = parseInt(match[1], 10);
            const flavorName = match[2].trim();
            const matchedFlavor = activeFlavors.find((f) => f.name === flavorName);
            const piecePrice =
              matchedFlavor && matchedFlavor.priceModifier > 0
                ? matchedFlavor.priceModifier
                : product.customPiecePrice && product.customPiecePrice > 0
                  ? product.customPiecePrice
                  : product.price;
            customTotal += piecePrice * boxQty;
          }
        }
        unitPrice = customTotal > 0 ? customTotal : (product.customPiecePrice || product.price);
      } else {
        if (item.size) {
          const matchedSize = product.sizes.find((s) => s.name === item.size);
          if (matchedSize && matchedSize.priceModifier > 0) {
            unitPrice = matchedSize.priceModifier;
          }
        }
        if (item.flavor) {
          const matchedFlavor = activeFlavors.find((f) => f.name === item.flavor);
          if (matchedFlavor && matchedFlavor.priceModifier > 0) {
            unitPrice = matchedFlavor.priceModifier;
          }
        }
      }

      if (item.quantityOption) {
        const matchedQtyOption = product.quantityOptions.find((q) => q.name === item.quantityOption);
        if (matchedQtyOption && matchedQtyOption.priceModifier > 0) {
          unitPrice += matchedQtyOption.priceModifier;
        }
      }

      return {
        productId: product.id,
        quantity: qty,
        price: unitPrice,
        size: item.size || null,
        flavor: item.flavor || null,
        quantityOption: item.quantityOption || null,
        photoUrl: item.photoUrl || null,
      };
    });

    const itemsTotal = verifiedItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const isPickup = data.orderType === "Pickup" || data.address === "Store Pickup";
    const verifiedDeliveryFee = isPickup
      ? 0
      : data.deliveryArea === "Nationwide"
        ? 350
        : 250;
    const total = itemsTotal + verifiedDeliveryFee;

    const order = await prisma.order.create({
      data: {
        customer: data.customer,
        email: data.email,
        phone: data.phone,
        address: isPickup ? "Store Pickup" : data.address,
        notes: data.notes,
        total,
        paymentMethod: "Cash",
        paymentStatus: "Pending",
        items: {
          create: verifiedItems,
        },
      },
    });

    revalidatePath("/dashboard/orders");
    revalidatePath("/dashboard");
    return order;
  } catch (error: any) {
    console.error("Failed to create order:", error);
    throw new Error(error.message || "Failed to create order");
  }
}

export async function updateOrderStatus(id: string, status: string) {
  await requireRole(ALL_ADMIN_ROLES);
  await prisma.order.update({ where: { id }, data: { status } });
  revalidatePath("/dashboard/orders");
  revalidatePath(`/dashboard/orders/${id}`);
  revalidatePath("/dashboard");
}

export async function deleteOrder(id: string) {
  await requireRole(MANAGER_ROLES);
  
  await prisma.order.delete({ where: { id } });
  revalidatePath("/dashboard/orders");
  revalidatePath("/dashboard");
}

// ─────────────────────────────────────────────────────────────────────────────
// Nav Menu
// ─────────────────────────────────────────────────────────────────────────────

export async function createNavItem(formData: FormData) {
  await requireRole(MANAGER_ROLES);

  const label = formData.get("label") as string;
  const url = formData.get("url") as string;
  const openNewTab = formData.get("openNewTab") === "true";
  const isVisible = formData.get("isVisible") !== "false";

  if (!label || !url) throw new Error("Label and URL are required.");

  const count = await prisma.navMenuItem.count();

  await prisma.navMenuItem.create({
    data: { label, url, openNewTab, isVisible, sortOrder: count },
  });

  revalidatePath("/dashboard/nav-menu");
  revalidatePath("/");
  redirect("/dashboard/nav-menu");
}

export async function updateNavItem(id: string, formData: FormData) {
  await requireRole(MANAGER_ROLES);

  const label = formData.get("label") as string;
  const url = formData.get("url") as string;
  const openNewTab = formData.get("openNewTab") === "true";
  const isVisible = formData.get("isVisible") !== "false";

  if (!label || !url) throw new Error("Label and URL are required.");

  await prisma.navMenuItem.update({
    where: { id },
    data: { label, url, openNewTab, isVisible },
  });

  revalidatePath("/dashboard/nav-menu");
  revalidatePath("/");
  redirect("/dashboard/nav-menu");
}

export async function deleteNavItem(id: string) {
  await requireRole(MANAGER_ROLES);

  await prisma.navMenuItem.delete({ where: { id } });
  revalidatePath("/dashboard/nav-menu");
  revalidatePath("/");
}

export async function seedDefaultNavItems() {
  await requireRole(MANAGER_ROLES);
  const count = await prisma.navMenuItem.count();
  if (count > 0) return;

  await prisma.navMenuItem.createMany({
    data: [
      { label: "Home", url: "/", sortOrder: 0, isVisible: true },
      { label: "Products", url: "/shop", sortOrder: 1, isVisible: true },
      { label: "About", url: "/about", sortOrder: 2, isVisible: true },
      { label: "News", url: "/news", sortOrder: 3, isVisible: true },
      { label: "Events", url: "/events", sortOrder: 4, isVisible: true },
      { label: "Contact", url: "/contact", sortOrder: 5, isVisible: true },
    ],
  });
}
export async function updateStoreSettings(formData: FormData) {
  await requireRole(MANAGER_ROLES);
  const pickupLocation = formData.get("pickupLocation") as string;
  
  if (!pickupLocation) {
    throw new Error("Pickup location is required");
  }
  
  await prisma.storeSetting.upsert({
    where: { id: "global" },
    update: { pickupLocation },
    create: { id: "global", pickupLocation }
  });
  
  revalidatePath("/");
  revalidatePath("/product/[id]", "page");
  revalidatePath("/dashboard/settings");
}

function cleanOptionalUrl(value: FormDataEntryValue | null): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export async function updateSocialSettings(formData: FormData) {
  await requireRole(MANAGER_ROLES);

  const data = {
    facebookUrl: cleanOptionalUrl(formData.get("facebookUrl")),
    instagramUrl: cleanOptionalUrl(formData.get("instagramUrl")),
    twitterUrl: cleanOptionalUrl(formData.get("twitterUrl")),
    youtubeUrl: cleanOptionalUrl(formData.get("youtubeUrl")),
    tiktokUrl: cleanOptionalUrl(formData.get("tiktokUrl")),
    linkedinUrl: cleanOptionalUrl(formData.get("linkedinUrl")),
    pinterestUrl: cleanOptionalUrl(formData.get("pinterestUrl")),
    whatsappUrl: cleanOptionalUrl(formData.get("whatsappUrl")),
  };

  await prisma.storeSetting.upsert({
    where: { id: "global" },
    update: data,
    create: { id: "global", ...data },
  });

  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath("/about");
  revalidatePath("/news");
  revalidatePath("/events");
  revalidatePath("/contact");
  revalidatePath("/dashboard/settings");
}

export async function resetAnalytics() {
  await requireRole(MANAGER_ROLES);

  await prisma.dailyAnalytics.deleteMany({});
  await prisma.pageAnalytics.deleteMany({});
  await prisma.locationAnalytics.deleteMany({});
  
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/settings");
}

export async function toggleCategoryVisibility(id: string, isVisible: boolean) {
  await requireRole(MANAGER_ROLES);

  await prisma.category.update({
    where: { id },
    data: { isVisible }
  });

  revalidatePath("/dashboard/categories");
  revalidatePath("/shop");
  revalidatePath("/");
}
