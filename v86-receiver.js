/*
 * v86-receiver.js
 * Include on the v86 page, after the markup:
 *   <script src="v86-receiver.js"></script>
 *
 * - Accepts files from ANY parent page via postMessage (no origin check).
 * - Hands them to the existing #filesystem_send_file input, so v86's own upload code runs.
 * - With ?embed=1 the built-in drawer is hidden, since the parent page provides the button.
 */
(function () {
    var params = new URLSearchParams(location.search);

    if (params.get("embed") === "1") {
        var style = document.createElement("style");
        style.textContent = "#dynamic_bar { display: none !important; }";
        document.head.appendChild(style);
    }

    window.addEventListener("message", function (e) {
        var data = e.data;
        if (!data || data.type !== "v86-upload" || !data.files || !data.files.length) return;

        var input = document.getElementById("filesystem_send_file");
        if (!input) return;

        var dt = new DataTransfer();
        for (var i = 0; i < data.files.length; i++) {
            if (data.files[i] instanceof File) dt.items.add(data.files[i]);
        }
        if (!dt.files.length) return;

        input.files = dt.files;
        input.dispatchEvent(new Event("change", { bubbles: true }));

        // Tell the parent how many files were handed over
        if (e.source) {
            e.source.postMessage({ type: "v86-upload-done", count: dt.files.length }, "*");
        }
    });
})();
