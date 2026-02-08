document.addEventListener('DOMContentLoaded', function() {
    const dropdownButton = document.querySelector('.dropdown-button');
    const dropdownContent = document.querySelector('.dropdown-content');

    if (dropdownButton && dropdownContent) {
        dropdownButton.addEventListener('click', function() {
            dropdownContent.classList.toggle('show');
        });

        // إغلاق القائمة عند النقر خارجها (تم الاحتفاظ به)
        document.addEventListener('click', function(event) {
            if (!dropdownContent.contains(event.target) && !dropdownButton.contains(event.target)) {
                dropdownContent.classList.remove('show');
            }
        });
    }
});

