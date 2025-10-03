const handleSubmit = async (e) => {
    e.preventDefault();
    setModalOpen(false);

    if (!role) {
        Swal.fire({
            icon: 'warning',
            title: 'กรุณาเลือกบทบาทผู้ใช้',
            text: 'บทบาทผู้ใช้ไม่สามารถว่างเปล่าได้',
            timer: 1500, 
        });
        return;
    }
}