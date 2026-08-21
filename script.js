// ================================
// SUPABASE CONFIG
// ================================
const SUPABASE_URL = "https://yohmunklwhaiagezhyju.supabase.co";

const SUPABASE_KEY =
  "sb_publishable_tlcx2L7Z8ur2mDzT532A5g_2YoD2CKT";

// Load Supabase library
const supabaseScript = document.createElement("script");
supabaseScript.src =
  "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
document.head.appendChild(supabaseScript);

supabaseScript.onload = () => {
  const supabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  );

  loadSiteData(supabase);
};


// ================================
// LOAD GALLERY + PRICING
// ================================
async function loadSiteData(supabase) {

  const galleryGrid =
    document.getElementById("galleryGrid");

  const galleryNote =
    document.getElementById("galleryNote");

  const pricingGrid =
    document.getElementById("pricingGrid");


  // -------------------------------
  // GALLERY
  // -------------------------------
  if (galleryGrid) {

    try {

      const { data, error } =
        await supabase
          .from("gallery")
          .select("*")
          .order("created_at", {
            ascending: false
          });

      if (error) throw error;

      galleryGrid.innerHTML = "";

      if (!data || data.length === 0) {

        galleryGrid.innerHTML =
          '<div class="photo">No photos uploaded yet.</div>';

      } else {

        data.forEach(item => {

          const card =
            document.createElement("div");

          card.className =
            "photo gallery-photo";


          const img =
            document.createElement("img");


          // Supabase public image URL
          const imageUrl =
            `${SUPABASE_URL}/storage/v1/object/public/gallery/${item.file_path}`;


          img.src = imageUrl;

          img.alt =
            item.title ||
            "Maa Maheswari Photography";

          img.loading = "lazy";


          img.onerror = () => {
            card.innerHTML =
              '<div class="photo">Photo unavailable</div>';
          };


          card.appendChild(img);


          if (item.title) {

            const title =
              document.createElement("div");

            title.className =
              "gallery-title";

            title.textContent =
              item.title;

            card.appendChild(title);
          }


          galleryGrid.appendChild(card);

        });

      }

      if (galleryNote) {

        galleryNote.textContent =
          "Photos updated from Admin panel.";

      }

    } catch (error) {

      console.error(
        "Gallery error:",
        error
      );

      galleryGrid.innerHTML =
        '<div class="photo">Gallery unavailable.</div>';

    }
  }


  // -------------------------------
  // PRICING
  // -------------------------------
  if (pricingGrid) {

    try {

      const { data, error } =
        await supabase
          .from("site_content")
          .select("packages")
          .eq("id", 1)
          .single();


      if (error) throw error;


      pricingGrid.innerHTML = "";


      const packages =
        Array.isArray(data.packages)
          ? data.packages
          : [];


      if (packages.length === 0) {

        pricingGrid.innerHTML =
          '<div class="price"><h3>No packages available</h3></div>';

      } else {

        packages.forEach((pkg, index) => {

          const card =
            document.createElement("div");

          card.className =
            "price" +
            (index === 1
              ? " featured"
              : "");


          const title =
            document.createElement("h3");

          title.textContent =
            pkg.name || "Package";


          const price =
            document.createElement("strong");

          price.textContent =
            pkg.price || "";


          const features =
            document.createElement("p");


          if (Array.isArray(pkg.features)) {

            features.innerHTML =
              pkg.features
                .map(x => escapeHtml(x))
                .join("<br>");

          }


          const button =
            document.createElement("a");

          button.className = "btn";

          button.href =
            "#booking";

          button.textContent =
            "Book";


          card.appendChild(title);
          card.appendChild(price);
          card.appendChild(features);
          card.appendChild(button);


          pricingGrid.appendChild(card);

        });

      }

    } catch (error) {

      console.error(
        "Pricing error:",
        error
      );

      pricingGrid.innerHTML =
        '<div class="price"><h3>Pricing unavailable</h3></div>';

    }
  }
}


// ================================
// SECURITY / HTML ESCAPE
// ================================
function escapeHtml(text) {

  return String(text).replace(
    /[&<>"']/g,
    function (char) {

      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      }[char];

    }
  );

}


// ================================
// BOOKING → WHATSAPP
// ================================
const bookingForm =
  document.getElementById("bookingForm");


if (bookingForm) {

  bookingForm.addEventListener(
    "submit",
    function (e) {

      e.preventDefault();


      const name =
        document.getElementById("name").value;

      const phone =
        document.getElementById("phone").value;

      const event =
        document.getElementById("event").value;

      const date =
        document.getElementById("date").value;

      const message =
        document.getElementById("message").value;


      const text =
        `Hello Maa Maheswari Photography, I want to book a ${event}. ` +
        `Name: ${name}, Phone: ${phone}, Date: ${date}, Message: ${message}`;


      window.open(
        "https://wa.me/918144129644?text=" +
        encodeURIComponent(text),
        "_blank"
      );

    }
  );

           }
