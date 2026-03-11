// ========================================
// KTP Management - jQuery Ajax CRUD
// ========================================

const API_URL = '/ktp';
let deleteTargetId = null;

// ---- Document Ready ----
$(document).ready(function () {
    loadKtp();
});

// ---- Load All KTP Data ----
function loadKtp() {
    $.ajax({
        url: API_URL,
        type: 'GET',
        dataType: 'json',
        success: function (data) {
            renderTable(data);
        },
        error: function (xhr) {
            showToast('Gagal memuat data KTP', 'error');
            $('#ktpTableBody').html(
                '<tr><td colspan="7" class="empty-state"><p>Gagal memuat data</p></td></tr>'
            );
        }
    });
}

// ---- Render Table ----
function renderTable(data) {
    const tbody = $('#ktpTableBody');
    tbody.empty();

    $('#totalBadge').text(data.length + ' data');

    if (data.length === 0) {
        tbody.html(
            '<tr><td colspan="7" class="empty-state">' +
            '<svg width="48" height="48" viewBox="0 0 48 48" fill="none"><rect x="6" y="10" width="36" height="28" rx="4" stroke="#64748b" stroke-width="2"/><path d="M6 18h36M18 18v20" stroke="#64748b" stroke-width="2"/></svg>' +
            '<p>Belum ada data KTP</p></td></tr>'
        );
        return;
    }

    $.each(data, function (index, ktp) {
        const genderClass = ktp.jenisKelamin === 'Laki-laki' ? 'gender-male' : 'gender-female';
        const formattedDate = formatDate(ktp.tanggalLahir);

        const row = '<tr>' +
            '<td>' + (index + 1) + '</td>' +
            '<td><span class="nomor-ktp">' + escapeHtml(ktp.nomorKtp) + '</span></td>' +
            '<td><span class="nama">' + escapeHtml(ktp.namaLengkap) + '</span></td>' +
            '<td>' + escapeHtml(ktp.alamat) + '</td>' +
            '<td>' + formattedDate + '</td>' +
            '<td><span class="gender-badge ' + genderClass + '">' + escapeHtml(ktp.jenisKelamin) + '</span></td>' +
            '<td><div class="action-btns">' +
            '<button class="btn btn-sm btn-icon-edit" onclick="editKtp(' + ktp.id + ')" title="Edit">' +
            '<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M10.08 1.92a1.5 1.5 0 0 1 2.12 2.12L5.13 11.1 2 12l.9-3.13 7.18-6.95z" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg> Edit' +
            '</button>' +
            '<button class="btn btn-sm btn-icon-delete" onclick="openDeleteModal(' + ktp.id + ')" title="Hapus">' +
            '<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 3.5h9M5 3.5V2.5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1M9.5 6v5M4.5 6v5M3.5 3.5l.5 8a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1l.5-8" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg> Hapus' +
            '</button>' +
            '</div></td>' +
            '</tr>';
        tbody.append(row);
    });
}

// ---- Save KTP (Create or Update) ----
function saveKtp(event) {
    event.preventDefault();

    const id = $('#ktpId').val();
    const ktpData = {
        nomorKtp: $('#nomorKtp').val().trim(),
        namaLengkap: $('#namaLengkap').val().trim(),
        alamat: $('#alamat').val().trim(),
        tanggalLahir: $('#tanggalLahir').val(),
        jenisKelamin: $('#jenisKelamin').val()
    };

    if (!ktpData.nomorKtp || !ktpData.namaLengkap || !ktpData.alamat || !ktpData.tanggalLahir || !ktpData.jenisKelamin) {
        showToast('Semua field harus diisi', 'warning');
        return;
    }

    const isUpdate = id !== '';
    const requestType = isUpdate ? 'PUT' : 'POST';
    const requestUrl = isUpdate ? API_URL + '/' + id : API_URL;

    $('#btnSubmit').prop('disabled', true);
    $('#btnSubmitText').text(isUpdate ? 'Memperbarui...' : 'Menyimpan...');

    $.ajax({
        url: requestUrl,
        type: requestType,
        contentType: 'application/json',
        data: JSON.stringify(ktpData),
        dataType: 'json',
        success: function (data) {
            showToast(isUpdate ? 'Data KTP berhasil diperbarui' : 'Data KTP berhasil ditambahkan', 'success');
            resetForm();
            loadKtp();
        },
        error: function (xhr) {
            let errorMsg = 'Terjadi kesalahan';
            try {
                const res = JSON.parse(xhr.responseText);
                if (typeof res === 'string') {
                    errorMsg = res;
                } else if (typeof res === 'object') {
                    const errors = Object.values(res);
                    if (errors.length > 0) {
                        errorMsg = errors.join(', ');
                    }
                }
            } catch (e) {
                if (xhr.responseText) {
                    errorMsg = xhr.responseText;
                }
            }
            showToast(errorMsg, 'error');
        },
        complete: function () {
            $('#btnSubmit').prop('disabled', false);
            const isUpdate = $('#ktpId').val() !== '';
            $('#btnSubmitText').text(isUpdate ? 'Perbarui Data' : 'Simpan Data');
        }
    });
}

// ---- Edit KTP ----
function editKtp(id) {
    $.ajax({
        url: API_URL + '/' + id,
        type: 'GET',
        dataType: 'json',
        success: function (ktp) {
            $('#ktpId').val(ktp.id);
            $('#nomorKtp').val(ktp.nomorKtp);
            $('#namaLengkap').val(ktp.namaLengkap);
            $('#alamat').val(ktp.alamat);
            $('#tanggalLahir').val(ktp.tanggalLahir);
            $('#jenisKelamin').val(ktp.jenisKelamin);

            $('#formTitle').html(
                '<span class="icon-circle" style="background:rgba(245,158,11,0.1);color:#f59e0b;">' +
                '<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M14.4 3.4a2 2 0 0 1 2.83 2.83L7.6 15.87 3 17l1.13-4.6L14.4 3.4z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
                '</span> Edit Data KTP'
            );
            $('#btnSubmitText').text('Perbarui Data');
            $('#btnCancelEdit').show();

            $('#formSection').get(0).scrollIntoView({ behavior: 'smooth', block: 'start' });
        },
        error: function () {
            showToast('Gagal mengambil data KTP', 'error');
        }
    });
}

// ---- Delete KTP ----
function openDeleteModal(id) {
    deleteTargetId = id;
    $('#deleteModal').addClass('show');
}

function closeDeleteModal() {
    deleteTargetId = null;
    $('#deleteModal').removeClass('show');
}

function confirmDelete() {
    if (!deleteTargetId) return;

    $('#btnConfirmDelete').prop('disabled', true).text('Menghapus...');

    $.ajax({
        url: API_URL + '/' + deleteTargetId,
        type: 'DELETE',
        success: function () {
            showToast('Data KTP berhasil dihapus', 'success');
            closeDeleteModal();
            loadKtp();
        },
        error: function (xhr) {
            let errorMsg = 'Gagal menghapus data';
            if (xhr.responseText) {
                errorMsg = xhr.responseText;
            }
            showToast(errorMsg, 'error');
            closeDeleteModal();
        },
        complete: function () {
            $('#btnConfirmDelete').prop('disabled', false).text('Hapus');
        }
    });
}

// ---- Form Helpers ----
function resetForm() {
    $('#ktpForm')[0].reset();
    $('#ktpId').val('');
    $('#btnCancelEdit').hide();
    $('#btnSubmitText').text('Simpan Data');
    $('#formTitle').html(
        '<span class="icon-circle">' +
        '<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
        '</span> Tambah Data KTP'
    );
}

function cancelEdit() {
    resetForm();
    showToast('Edit dibatalkan', 'warning');
}

// ---- Toast Notification ----
function showToast(message, type) {
    const $toast = $('#toast');
    $toast.text(message)
        .removeClass('show success error warning')
        .addClass(type);

    $toast[0].offsetHeight;

    $toast.addClass('show');

    clearTimeout($toast.data('timeout'));
    $toast.data('timeout', setTimeout(function () {
        $toast.removeClass('show');
    }, 3500));
}

// ---- Utility ----
function formatDate(dateStr) {
    if (!dateStr) return '-';
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des'];
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    const day = parseInt(parts[2], 10);
    const month = months[parseInt(parts[1], 10) - 1];
    const year = parts[0];
    return day + ' ' + month + ' ' + year;
}

function escapeHtml(text) {
    if (!text) return '';
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
    return text.replace(/[&<>"']/g, function (m) { return map[m]; });
}
