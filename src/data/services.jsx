import {
  FaTshirt,
  FaShoePrints,
  FaBolt,
  FaPumpSoap,
} from "react-icons/fa";

import { MdOutlineBedroomChild } from "react-icons/md";
import { GiTowel } from "react-icons/gi";

const services = [
  {
    icon: <GiTowel size={45} />,
    title: "Cuci Kiloan",
    desc: "Layanan cuci kiloan cepat, bersih, dan wangi.",
  },
  {
    icon: <FaTshirt size={45} />,
    title: "Cuci Satuan",
    desc: "Perawatan pakaian favorit dengan hasil maksimal.",
  },
  {
    icon: <FaShoePrints size={45} />,
    title: "Cuci Sepatu",
    desc: "Membersihkan sepatu hingga tampak seperti baru.",
  },
  {
    icon: <MdOutlineBedroomChild size={45} />,
    title: "Cuci Bed Cover",
    desc: "Bed cover bersih tanpa merusak serat kain.",
  },
  {
    icon: <FaPumpSoap size={45} />,
    title: "Cuci Boneka",
    desc: "Boneka kesayangan kembali bersih dan harum.",
  },
  {
    icon: <FaBolt size={45} />,
    title: "Laundry Express",
    desc: "Selesai hanya dalam beberapa jam.",
  },
];

export default services;