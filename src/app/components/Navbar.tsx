import Link from "next/link";
import Script from "next/script";
import React from "react";

export default function Navbar() {
  return (
    <div>
      <>
        <meta httpEquiv="Content-Type" content="text/html; charset=UTF-8" />
        <meta
          name="description"
          content="Orbitor,business,company,agency,modern,bootstrap4,tech,software"
        />
        <meta name="author" content="themefisher.com" />
        <title>Novena- Health &amp; Care Medical template</title>
        {/* Favicon */}
        <link
          rel="shortcut icon"
          type="image/x-icon"
          href="/images/favicon.ico"
        />
        {/* bootstrap.min css */}
        <link rel="stylesheet" href="plugins/bootstrap/css/bootstrap.min.css" />
        {/* Icon Font Css */}
        <link rel="stylesheet" href="plugins/icofont/icofont.min.css" />
        {/* Slick Slider  CSS */}
        <link rel="stylesheet" href="plugins/slick-carousel/slick/slick.css" />
        <link
          rel="stylesheet"
          href="plugins/slick-carousel/slick/slick-theme.css"
        />
        {/* Main Stylesheet */}
        <link rel="stylesheet" href="css/style.css" />
        <header>
          <div className="header-top-bar">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-lg-6">
                  <ul className="top-bar-info list-inline-item pl-0 mb-0">
                    <li className="list-inline-item">
                      <a href="mailto:support@gmail.com">
                        <i className="icofont-support-faq mr-2" />
                        support@novena.com
                      </a>
                    </li>
                    <li className="list-inline-item">
                      <i className="icofont-location-pin mr-2" />
                      Address Ta-134/A, New York, USA{" "}
                    </li>
                  </ul>
                </div>
                <div className="col-lg-6">
                  <div className="text-lg-right top-right-bar mt-2 mt-lg-0">
                    <a href="tel:+23-345-67890">
                      <span>Call Now : </span>
                      <span className="h4">823-4565-13456</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <nav className="navbar navbar-expand-lg navigation" id="navbar">
            <div className="container">
              <a className="navbar-brand" href="index.html">
                <img src="images/logo.png" alt="" className="img-fluid" />
              </a>
              <button
                className="navbar-toggler collapsed"
                type="button"
                data-toggle="collapse"
                data-target="#navbarmain"
                aria-controls="navbarmain"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span className="icofont-navigation-menu" />
              </button>
              <div className=" navbar-collapse" id="navbarmain">
                <ul className="navbar-nav ml-auto">
                  <li className="nav-item active">
                    <Link className="nav-link" href="/">
                      หน้าหลัก
                    </Link>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="/about">
                      เกี่ยวกับเรา
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="/service">
                      บริการ
                    </a>
                  </li>
                  <li className="nav-item dropdown">
                    <a
                      className="nav-link dropdown-toggle"
                      href="department.html"
                      id="dropdown02"
                      data-toggle="dropdown"
                      aria-haspopup="true"
                      aria-expanded="false"
                    >
                      AI ขับเคลื่อนนโยบายสาธารณะ{" "}
                      <i className="icofont-thin-down" />
                    </a>
                    <ul className="dropdown-menu" aria-labelledby="dropdown02">
                      <li>
                        <a className="dropdown-item" href="/department">
                          Departments
                        </a>
                      </li>
                      <li>
                        <a className="dropdown-item" href="/departmentsingle">
                          Department Single
                        </a>
                      </li>
                    </ul>
                  </li>
                  <li className="nav-item dropdown">
                    <a
                      className="nav-link dropdown-toggle"
                      href="doctor.html"
                      id="dropdown03"
                      data-toggle="dropdown"
                      aria-haspopup="true"
                      aria-expanded="false"
                    >
                      บุคลากร <i className="icofont-thin-down" />
                    </a>
                    <ul className="dropdown-menu" aria-labelledby="dropdown03">
                      <li>
                        <a className="dropdown-item" href="/doctor">
                          Doctors
                        </a>
                      </li>
                      <li>
                        <a className="dropdown-item" href="/doctorsingle">
                          Doctor Single
                        </a>
                      </li>
                      <li>
                        <a className="dropdown-item" href="/appoinment">
                          Appoinment
                        </a>
                      </li>
                    </ul>
                  </li>
                  <li className="nav-item dropdown">
                    <a
                      className="nav-link dropdown-toggle"
                      href="blog-sidebar.html"
                      id="dropdown05"
                      data-toggle="dropdown"
                      aria-haspopup="true"
                      aria-expanded="false"
                    >
                      บทความ <i className="icofont-thin-down" />
                    </a>
                    <ul className="dropdown-menu" aria-labelledby="dropdown05">
                      <li>
                        <a className="dropdown-item" href="/blog">
                          Blog with Sidebar
                        </a>
                      </li>
                      <li>
                        <a className="dropdown-item" href="/blogsingle">
                          Blog Single
                        </a>
                      </li>
                    </ul>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="/contact">
                      ติดต่อ
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </nav>
        </header>

        {/* 
    Essential Scripts
    =====================================*/}
        {/* Main jQuery */}
        {/* Bootstrap 4.3.2 */}
        {/* Slick Slider */}
        {/* Counterup */}
        {/* Google Map */}

        <Script src="plugins/jquery/jquery.js"></Script>
        <Script src="plugins/bootstrap/js/popper.js"></Script>
        <Script src="plugins/bootstrap/js/bootstrap.min.js"></Script>
        <Script src="plugins/counterup/jquery.easing.js"></Script>
        <Script src="plugins/slick-carousel/slick/slick.min.js"></Script>
        <Script src="plugins/counterup/jquery.waypoints.min.js"></Script>
        <Script src="plugins/shuffle/shuffle.min.js"></Script>
        <Script src="plugins/counterup/jquery.counterup.min.js"></Script>
        <Script src="plugins/google-map/map.js"></Script>
        <Script src="https://maps.googleapis.com/maps/api/js?key=AIzaSyAkeLMlsiwzp6b3Gnaxd86lvakimwGA6UA&callback=initMap"></Script>
        <Script src="js/script.js"></Script>
        <Script src="js/contact.js"></Script>
      </>
    </div>
  );
}
