-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Mar 18, 2026 at 04:12 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `project`
--

-- --------------------------------------------------------

--
-- Table structure for table `chef`
--

CREATE TABLE `chef` (
  `id_chef` int(11) NOT NULL,
  `matricule` varchar(20) DEFAULT NULL,
  `nom` varchar(50) DEFAULT NULL,
  `prenom` varchar(50) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `chef`
--

INSERT INTO `chef` (`id_chef`, `matricule`, `nom`, `prenom`, `password`) VALUES
(1, 'C001', 'Idrissi', 'Hassan', '1234');

-- --------------------------------------------------------

--
-- Table structure for table `document`
--

CREATE TABLE `document` (
  `id` int(11) NOT NULL,
  `id_student` int(7) DEFAULT NULL,
  `type_document` varchar(100) DEFAULT NULL,
  `etat` varchar(20) DEFAULT 'en cours',
  `date_creation` datetime DEFAULT current_timestamp(),
  `raison` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `document`
--

INSERT INTO `document` (`id`, `id_student`, `type_document`, `etat`, `date_creation`, `raison`) VALUES
(1, 1234567, 'Attestation de scolarité', 'pris', '2026-03-07 15:10:25', NULL),
(2, 1234567, 'Relevé de notes', 'pris', '2026-03-07 15:20:41', NULL),
(3, 1234567, 'Attestation de scolarité', 'pris', '2026-03-07 15:32:05', NULL),
(4, 1234567, 'Relevé de notes', 'pris', '2026-03-07 15:46:35', NULL),
(5, 1234567, 'Relevé de notes', 'pris', '2026-03-07 19:11:37', NULL),
(6, 5366473, 'Relevé de notes', 'declined', '2026-03-08 13:44:25', NULL),
(7, 1234567, 'Attestation de scolarité', 'pris', '2026-03-09 13:55:02', NULL),
(8, 1234567, 'Récupération de diplôme', 'declined', '2026-03-09 13:57:42', 'i dont know i dont like you hh '),
(9, 1234567, 'Relevé de notes', 'declined', '2026-03-11 13:58:02', NULL),
(10, 1234567, 'Attestation de scolarité', 'declined', '2026-03-11 13:58:31', 'nnnnnnnnnnnnnnnnnnnnnnnnnn'),
(11, 1234567, 'Relevé de notes', 'declined', '2026-03-11 14:04:27', NULL),
(12, 1234567, 'Relevé de notes', 'delivred', '2026-03-11 14:05:58', NULL),
(13, 1234567, 'Relevé de notes', 'pris', '2026-03-11 15:19:13', NULL),
(14, 1234567, 'Attestation de scolarité', 'en cours', '2026-03-12 12:38:46', NULL),
(15, 4291748, 'Récupération de diplôme', 'declined', '2026-03-14 14:45:35', 'wil daes not the rihggt idai\n'),
(16, 6751348, 'Relevé de notes', 'en cours', '2026-03-14 14:51:26', NULL),
(17, 1234567, 'Récupération de diplôme', 'declined', '2026-03-16 15:55:16', 'hhhhhhhhh');

-- --------------------------------------------------------

--
-- Table structure for table `fonctionnaire`
--

CREATE TABLE `fonctionnaire` (
  `id_fonctionnaire` int(11) NOT NULL,
  `matricule` varchar(20) DEFAULT NULL,
  `nom` varchar(50) DEFAULT NULL,
  `prenom` varchar(50) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `fonctionnaire`
--

INSERT INTO `fonctionnaire` (`id_fonctionnaire`, `matricule`, `nom`, `prenom`, `password`) VALUES
(1, 'F001', 'Benali', 'Mohamed', '123456');

-- --------------------------------------------------------

--
-- Table structure for table `student`
--

CREATE TABLE `student` (
  `id_student` int(7) NOT NULL,
  `nom` varchar(50) DEFAULT NULL,
  `prenom` varchar(50) DEFAULT NULL,
  `niveau` varchar(20) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `student`
--

INSERT INTO `student` (`id_student`, `nom`, `prenom`, `niveau`, `password`) VALUES
(1042837, 'Alaoui', 'Youssef', '1er année licence', 'Ys@10428'),
(1234567, 'azouzout', 'abdelkhalek', '1er  année licence', 'pass123'),
(1583746, 'Jabri', 'Hajar', '3ème année licence', 'Hj@15837'),
(1726483, 'Tazi', 'Badr', '2ème année master', 'Bd@17264'),
(2253622, 'el amrani', 'youssef', '1er annee', 'pass124'),
(2583917, 'Ziani', 'Houda', '2ème année master', 'Hd#25839'),
(2817364, 'Benali', 'Fatima', '1er année licence', 'Ft#28173'),
(2946183, 'Karimi', 'Rachid', '3ème année licence', 'Rc#29461'),
(3183722, 'benali', 'sara', '2eme annee', 'pass125'),
(3654129, 'Cherkaoui', 'Amine', '1er année licence', 'Am!36541'),
(3817652, 'Lahlou', 'Imane', '3ème année licence', 'Im!38176'),
(4273732, 'talbi', 'amine', '1er annee', 'pass126'),
(4291748, 'Doukkali', 'Sara', '1er année licence', 'Sr@42917'),
(4629371, 'Moussaoui', 'Tariq', '1er année master', 'Tq@46293'),
(5284916, 'Naciri', 'Souad', '1er année master', 'Sd#52849'),
(5366473, 'chahbi', 'salma', '2eme annee', 'pass127'),
(5738291, 'El Amrani', 'Khalid', '2ème année licence', 'Kh#57382'),
(6103847, 'Fassi', 'Nadia', '2ème année licence', 'Nd!61038'),
(6751348, 'Ouazzani', 'Hamza', '1er année master', 'Hz!67513'),
(7392815, 'Qadiri', 'Loubna', '1er année master', 'Lb@73928'),
(7465392, 'Ghazi', 'Omar', '2ème année licence', 'Om@74653'),
(8163749, 'Rhazali', 'Karim', '2ème année master', 'Kr#81637'),
(8924615, 'Hamdouni', 'Zineb', '2ème année licence', 'Zn#89246'),
(9047263, 'Saidi', 'Amina', '2ème année master', 'Am!90472'),
(9371284, 'Idrissi', 'Mehdi', '3ème année licence', 'Mh!93712');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `chef`
--
ALTER TABLE `chef`
  ADD PRIMARY KEY (`id_chef`);

--
-- Indexes for table `document`
--
ALTER TABLE `document`
  ADD PRIMARY KEY (`id`),
  ADD KEY `id_student` (`id_student`);

--
-- Indexes for table `fonctionnaire`
--
ALTER TABLE `fonctionnaire`
  ADD PRIMARY KEY (`id_fonctionnaire`);

--
-- Indexes for table `student`
--
ALTER TABLE `student`
  ADD PRIMARY KEY (`id_student`),
  ADD UNIQUE KEY `password` (`password`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `chef`
--
ALTER TABLE `chef`
  MODIFY `id_chef` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `document`
--
ALTER TABLE `document`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT for table `fonctionnaire`
--
ALTER TABLE `fonctionnaire`
  MODIFY `id_fonctionnaire` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `document`
--
ALTER TABLE `document`
  ADD CONSTRAINT `document_ibfk_1` FOREIGN KEY (`id_student`) REFERENCES `student` (`id_student`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
