/**
 * G-Line Maritime Private Limited - Main Application Script
 * Powered by jQuery & Bootstrap 5
 */

$(document).ready(function () {
  'use strict';

  // 1. Navbar Sticky & Scroll State
  const $navbar = $('.main-navbar');
  const $backToTop = $('#btnBackToTop');

  $(window).on('scroll', function () {
    const scrollPos = $(this).scrollTop();

    // Toggle navbar shadow/padding
    if (scrollPos > 40) {
      $navbar.addClass('scrolled');
    } else {
      $navbar.remove('scrolled');
    }

    // Toggle Back to Top button
    if (scrollPos > 350) {
      $backToTop.addClass('show');
    } else {
      $backToTop.removeClass('show');
    }

    // Update active nav-link based on scroll position
    updateActiveNavLink(scrollPos);
  });

  // 2. Smooth Scroll for Navigation Links
  $('a[href^="#"]').on('click', function (e) {
    const targetId = $(this).attr('href');
    if (targetId === '#' || targetId === '') return;

    const $target = $(targetId);
    if ($target.length) {
      e.preventDefault();
      const navHeight = $navbar.outerHeight() || 70;
      $('html, body').animate(
        {
          scrollTop: $target.offset().top - navHeight + 5,
        },
        500
      );

      // Close mobile navbar collapse if open
      const $navCollapse = $('.navbar-collapse');
      if ($navCollapse.hasClass('show')) {
        $('.navbar-toggler').trigger('click');
      }
    }
  });

  // Back to top click
  $backToTop.on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 500);
  });

  // Active Nav Link Tracker
  function updateActiveNavLink(scrollPos) {
    const navHeight = $navbar.outerHeight() || 70;
    const sections = $('section[id]');

    sections.each(function () {
      const top = $(this).offset().top - navHeight - 30;
      const bottom = top + $(this).outerHeight();
      const id = $(this).attr('id');

      if (scrollPos >= top && scrollPos < bottom) {
        $('.navbar-nav .nav-link').removeClass('active');
        $(`.navbar-nav .nav-link[href="#${id}"]`).addClass('active');
      }
    });
  }

  // 3. Counter Animation for Metrics
  let countersAnimated = false;
  function checkCounters() {
    const $metricsSection = $('#metricsStrip');
    if (!$metricsSection.length || countersAnimated) return;

    const winTop = $(window).scrollTop();
    const winBottom = winTop + $(window).height();
    const elemTop = $metricsSection.offset().top;

    if (winBottom > elemTop) {
      countersAnimated = true;
      $('.counter-val').each(function () {
        const $this = $(this);
        const target = parseInt($this.data('target'), 10);
        if (isNaN(target)) return;

        $({ countNum: 0 }).animate(
          { countNum: target },
          {
            duration: 1600,
            easing: 'swing',
            step: function () {
              $this.text(Math.floor(this.countNum));
            },
            complete: function () {
              $this.text(this.countNum);
            },
          }
        );
      });
    }
  }

  $(window).on('scroll', checkCounters);
  checkCounters(); // Initial check on load

  // 4. Contact Form Tab Switcher (Client Inquiry vs Seafarer Application)
  $('.contact-tab-btn').on('click', function () {
    const targetTab = $(this).data('tab');
    $('.contact-tab-btn').removeClass('active');
    $(this).addClass('active');

    if (targetTab === 'client') {
      $('#formClientInquiry').removeClass('d-none');
      $('#formSeafarerApplication').addClass('d-none');
    } else {
      $('#formSeafarerApplication').removeClass('d-none');
      $('#formClientInquiry').addClass('d-none');
    }
  });

  // 5. Client Inquiry Form Submission
  $('#formClientInquiry').on('submit', function (e) {
    e.preventDefault();
    const $btn = $(this).find('button[type="submit"]');
    const originalText = $btn.html();

    $btn.prop('disabled', true).html('<i class="bi bi-hourglass-split"></i> Submitting...');

    setTimeout(function () {
      $btn.prop('disabled', false).html(originalText);
      $('#clientAlertSuccess').removeClass('d-none');
      $('#formClientInquiry')[0].reset();

      setTimeout(function () {
        $('#clientAlertSuccess').addClass('d-none');
      }, 6000);
    }, 900);
  });

  // 6. Seafarer Application Form Submission
  $('#formSeafarerApplication').on('submit', function (e) {
    e.preventDefault();
    const $btn = $(this).find('button[type="submit"]');
    const originalText = $btn.html();

    $btn.prop('disabled', true).html('<i class="bi bi-hourglass-split"></i> Processing...');

    setTimeout(function () {
      $btn.prop('disabled', false).html(originalText);
      $('#seafarerAlertSuccess').removeClass('d-none');
      $('#formSeafarerApplication')[0].reset();

      setTimeout(function () {
        $('#seafarerAlertSuccess').addClass('d-none');
      }, 6000);
    }, 900);
  });

  // 7. Dynamic Service Detail Modal Handler
  const serviceDetailsData = {
    crew: {
      title: 'Crew Management & Manning Services',
      image: 'assets/images/crew_bridge.jpg',
      badge: 'STCW 2010 | MLC 2006 | ISM Code',
      text: 'GLM provides comprehensive Crew Manning Services globally. Our mission is to provide high standard quality crew to principal owners across the world. All officers and crew are selected on the basis of verified competency, good health, and moral conduct. We deploy personnel conforming to ISM Code, IMO Standards, STCW 2010, MLC 2006, ILO, and Flag Compliances with proficient English communication skills.',
      highlights: [
        'Vast and continuously updated database of professional Indian and international seafarers.',
        'Total crew management for all ranks and all vessel types (Container, Tankers, Bulk Carriers, Rigs).',
        'End-to-end coordination: documentation, visa, embarkation, and repatriation.',
        'Strict on-board safety protocols and seafarer welfare monitoring.',
      ],
    },
    technical: {
      title: 'Technical Ship Management',
      image: 'assets/images/technical_repair.jpg',
      badge: 'Safe, Reliable & Cost-Effective Operations',
      text: 'Technical management involves maritime services that maximize the efficiency and physical condition of a vessel throughout its working life. We provide high quality technical ship management through an expert team of superintendents and seafarers ensuring safe, reliable, and transparent operations.',
      highlights: [
        'Technical assistance for ship repairs, machinery delivery, and installations.',
        'Experienced team of qualified marine engineers dealing with ship repair yards globally.',
        'Supply of spare parts for Main & Auxiliary Engines, pumps, coolers, Inert Gas Systems, and Incinerators.',
        'Cost optimization by providing certified spares at competitive market prices with prompt dispatch.',
      ],
    },
    oilgas: {
      title: 'Oil & Gas Offshore Solutions',
      image: 'assets/images/oil_gas_offshore.jpg',
      badge: 'OSPA Approved Manning Specialists',
      text: 'GLM specializes in recruiting and securing professional personnel for offshore and onshore senior management for our international clients. We do not rely exclusively on static databases, but proactively source and mobilize competence-assured personnel for the Oil & Gas industry at short notice.',
      highlights: [
        'Qualified competence-assured personnel for offshore platforms, FPSO, and support vessels.',
        'Provision of trained and certificated personnel for permanent and temporary contracts.',
        'Assistance in offshore safety courses through OSPA (Offshore Seafarers & Professional Association) approved institutes.',
        'Rapid mobilization framework to meet urgent offshore operational demands.',
      ],
    },
    drydock: {
      title: 'Dry-Dock Project Monitoring',
      image: 'assets/images/drydock_ship.jpg',
      badge: 'Intermediate & Special Surveys | Cost Control',
      text: 'Dry-docking projects, both intermediate and special surveys, need to be efficiently managed to safeguard the interests of shipowners, bareboat charterers, and investors. GLM brings extensive experience in managing ship dry-docking projects specifically in the Asia-Pacific region, including complex Chinese shipyards.',
      highlights: [
        'Comprehensive project management: scope, quality, timeline, and budget control.',
        'Preparedness of dry-dock specifications and proactive spare parts procurement.',
        'Monitoring actual cost versus budget and assessing shipyard variance.',
        'Daily progress reports with rationale to support ship managers and staff.',
      ],
    },
    stores: {
      title: 'Stores, Spares, Provisions & Marine Supply',
      image: 'assets/images/maritime_personnel.jpg',
      badge: 'Round-The-Clock Ship Chandlery & Supply',
      text: 'Prompt supply of marine stores and provisions is essential for vessel readiness. GLM provides end-to-end supply services with top quality standards and competitive pricing.',
      highlights: [
        'Deck & Engine stores, tools, safety equipment, and machinery spares.',
        'Hygiene materials, fresh & dry food provisions, and bonded stores.',
        'Wire & mooring ropes, marine chemicals, protective coatings, and paints.',
        'Lube oil, greases, pumps, motors, marine automation, calibration, and gas refills.',
      ],
    },
    flagdoc: {
      title: 'Flag State Documentation & Class Registration',
      image: 'assets/images/flag_globe.png',
      badge: '10+ Maritime Flag Administrations',
      text: 'GLM specializes in providing flag/class registration, seafarer endorsements, and vessel documentation services to avoid port state control delays and ensure absolute compliance across international waters.',
      highlights: [
        'Continuous Discharge Certificate (CDC) / Seaman Book processing.',
        'Watchkeeping Certificates & ABLE Seafarer endorsements.',
        'Dangerous Cargo Endorsements (DCE) for Basic & Advanced Oil, Chemical, and Gas.',
        'Certificate of Receipt of Application (CRA) & Certificate of Endorsement (COE).',
        'Authorized documentation for India, Panama, Bahamas, Liberia, St. Kitts & Nevis, Honduras, Malta, Palau, Marshall Islands, Cyprus.',
      ],
    },
  };

  $('.btn-service-detail').on('click', function () {
    const serviceKey = $(this).data('service');
    const data = serviceDetailsData[serviceKey];
    if (!data) return;

    $('#serviceModalTitle').text(data.title);
    $('#serviceModalBadge').text(data.badge);
    $('#serviceModalImg').attr('src', data.image).attr('alt', data.title);
    $('#serviceModalText').text(data.text);

    const $list = $('#serviceModalHighlights');
    $list.empty();
    data.highlights.forEach(function (item) {
      $list.append(`<li><i class="bi bi-check-circle-fill text-primary me-2"></i>${item}</li>`);
    });

    const serviceModal = new bootstrap.Modal(document.getElementById('serviceDetailModal'));
    serviceModal.show();
  });
});
