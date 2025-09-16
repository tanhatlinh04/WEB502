type HinhChuNhat = {
  chuVi: number;
  dienTich: number;
};

function tinhToanHinhChuNhat(chieuDai: number, chieuRong: number): HinhChuNhat {
  const chuVi = (chieuDai + chieuRong) * 2;
  const dienTich = chieuDai * chieuRong;

  return {
    chuVi,
    dienTich,
  };
}

const ketQua = tinhToanHinhChuNhat(5, 8);
console.log(ketQua.chuVi); // 26
console.log(ketQua.dienTich); // 40
