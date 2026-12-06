export interface NestedServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  detailedOverview: string;
  keyDeliverables: string[];
  idealFor: string[];
  comingSoon?: boolean;
}

export interface ServiceCategory {
  id: string;
  slug: string;
  categoryNumber: string; // "01" .. "12"
  title: string;
  tagline: string;
  summary: string;
  iconName: string;
  comingSoon?: boolean;
  comingSoonNote?: string;
  subServices: NestedServiceItem[];
}

export const servicesCatalog: ServiceCategory[] = [
  {
    id: "managed-it-services",
    slug: "managed-it-services",
    categoryNumber: "01",
    title: "Managed IT Support",
    tagline: "Proactive day-to-day IT operations, endpoint care, and responsive help desk.",
    summary:
      "Keep every workstation, user account, peripheral, and facility system running reliably with structured remote and on-site IT support, disciplined patching, and lifecycle asset oversight.",
    iconName: "Headphones",
    subServices: [
      {
        id: "managed-remote-it-support",
        slug: "remote-it-support",
        title: "Remote IT Support",
        shortDesc: "Rapid remote diagnostics and issue resolution for distributed and office teams.",
        detailedOverview:
          "Resolve software glitches, email configuration errors, login lockouts, and application performance issues within minutes through secure encrypted remote sessions without waiting for technician travel.",
        keyDeliverables: [
          "Encrypted remote desktop triage and live screen troubleshooting",
          "Immediate diagnosis of operating system and productivity suite errors",
          "User account password resets, profile fixes, and permission checks",
          "Ticket logging with clear root-cause notes and resolution verification",
        ],
        idealFor: [
          "Hybrid and remote workforces",
          "Multi-branch offices needing fast first-line response",
          "Teams aiming to minimize employee downtime",
        ],
      },
      {
        id: "managed-onsite-it-support",
        slug: "on-site-it-support",
        title: "On-site IT Support",
        shortDesc: "Hands-on engineering visits for physical hardware, cabling, and workplace IT.",
        detailedOverview:
          "Dispatch qualified field engineers directly to your workplace when physical intervention is required, from workstation commissioning and rack troubleshooting to conference room and network hardware repair.",
        keyDeliverables: [
          "Scheduled preventive site visits and emergency on-site dispatch",
          "Physical inspection of workstations, cabling, racks, and peripherals",
          "Hardware component swaps, firmware recovery, and desk-side onboarding",
          "Coordination with ISP and OEM vendors during physical fault isolation",
        ],
        idealFor: [
          "Corporate offices and manufacturing floors",
          "Complex hardware or physical connectivity incidents",
          "Office expansions requiring hands-on deployment",
        ],
      },
      {
        id: "managed-desktop-support",
        slug: "desktop-support",
        title: "Desktop Support",
        shortDesc: "End-to-end maintenance, tuning, and hardware care for business desktops.",
        detailedOverview:
          "Keep office workstations fast, clean, and dependable through OS health checks, component upgrades, peripheral pairing, and prompt repair of boot, thermal, or display issues.",
        keyDeliverables: [
          "OS installation, domain joining, and standard corporate image setup",
          "Hardware diagnostics for power supplies, memory, storage, and graphics",
          "RAM and NVMe SSD upgrades to extend workstation service life",
          "Multi-monitor docking, cable tidying, and thermal dust maintenance",
        ],
        idealFor: [
          "Finance, operations, and engineering desk teams",
          "Workstations running resource-intensive ERP or CAD tools",
          "Organizations standardizing office PC configurations",
        ],
      },
      {
        id: "managed-laptop-support",
        slug: "laptop-support",
        title: "Laptop Support",
        shortDesc: "Mobility-focused laptop provisioning, security hardening, and field repair.",
        detailedOverview:
          "Ensure traveling executives and hybrid employees work securely from anywhere with pre-configured corporate laptops, disk encryption, VPN readiness, battery health monitoring, and quick part replacements.",
        keyDeliverables: [
          "Zero-touch or pre-imaged laptop onboarding with BitLocker encryption",
          "VPN, Wi-Fi profile, and docking station compatibility configuration",
          "Battery, keyboard, hinge, charger, and display fault resolution",
          "Secure device wipe and re-provisioning during employee transitions",
        ],
        idealFor: [
          "Sales teams, consultants, and mobile leadership",
          "Organizations issuing standardized Windows or macOS laptops",
          "Businesses with frequent staff onboarding and offboarding",
        ],
      },
      {
        id: "managed-printer-support",
        slug: "printer-support",
        title: "Printer Support",
        shortDesc: "Reliable setup, spooler troubleshooting, and driver care for office printers.",
        detailedOverview:
          "Eliminate print queue bottlenecks, offline network printers, and scan-to-email failures across multi-function devices so administrative and warehouse workflows stay uninterrupted.",
        keyDeliverables: [
          "Network printer IP reservation, driver deployment, and queue tuning",
          "Scan-to-folder and scan-to-email SMTP relay configuration",
          "Print spooler crash recovery and firmware stabilization",
          "Paper feed diagnostics, connectivity checks, and vendor escalation",
        ],
        idealFor: [
          "High-volume administrative, legal, and logistics offices",
          "Shared departmental multifunction printer fleets",
          "Warehouses relying on thermal and barcode label printing",
        ],
      },
      {
        id: "managed-user-management",
        slug: "user-management",
        title: "User Management",
        shortDesc: "Structured identity lifecycle, role-based access, and onboarding governance.",
        detailedOverview:
          "Standardize how employee accounts are created, modified, and decommissioned across directory services, email, and business applications so every user receives least-privilege access from day one.",
        keyDeliverables: [
          "Joiner, mover, and leaver account provisioning checklists",
          "Role-based group memberships, shared mailbox, and folder permissions",
          "Multi-factor authentication enrollment and password policy enforcement",
          "Immediate access revocation and data archival upon staff exit",
        ],
        idealFor: [
          "Growing companies formalizing IT security controls",
          "HR and IT teams coordinating frequent hiring cycles",
          "Regulated teams requiring clean access audit trails",
        ],
      },
      {
        id: "managed-software-troubleshooting",
        slug: "software-troubleshooting",
        title: "Software Troubleshooting",
        shortDesc: "Root-cause resolution for business applications, OS errors, and conflicts.",
        detailedOverview:
          "Diagnose and fix application crashes, update regressions, licensing errors, and plugin conflicts across productivity suites, accounting tools, browsers, and line-of-business software.",
        keyDeliverables: [
          "Event log analysis and crash dump triage for recurring app errors",
          "Clean reinstallation, registry repair, and runtime dependency fixes",
          "Compatibility mode and driver alignment for legacy business software",
          "Vendor support coordination for specialized ERP or CRM defects",
        ],
        idealFor: [
          "Teams experiencing slow or crashing business software",
          "Accounting and operations groups using specialized desktop apps",
          "Workplaces migrating between operating system versions",
        ],
      },
      {
        id: "managed-patch-management",
        slug: "patch-management",
        title: "Patch Management",
        shortDesc: "Scheduled OS and third-party application patching with minimal disruption.",
        detailedOverview:
          "Close known security vulnerabilities and stability bugs without interrupting working hours through tested, staged deployment of Windows, macOS, and common third-party application updates.",
        keyDeliverables: [
          "Automated patch rings covering critical security and feature updates",
          "Third-party application patching for browsers, PDF tools, and runtimes",
          "Maintenance-window scheduling and controlled reboot policies",
          "Monthly patch compliance reporting across managed endpoints",
        ],
        idealFor: [
          "Security-conscious organizations reducing exposure windows",
          "Distributed teams without centralized IT update automation",
          "Businesses preparing for security audits or cyber insurance",
        ],
      },
      {
        id: "managed-it-asset-management",
        slug: "it-asset-management",
        title: "IT Asset Management",
        shortDesc: "Complete hardware and software inventory tracking from purchase to retirement.",
        detailedOverview:
          "Gain full visibility over every laptop, desktop, server, monitor, and software license your company owns, including serial numbers, user assignments, warranty dates, and refresh timelines.",
        keyDeliverables: [
          "Centralized asset register with serial numbers, specs, and assignees",
          "Warranty, AMC, and software license expiration tracking",
          "Lifecycle replacement forecasting to prevent sudden hardware failures",
          "Certified decommissioning and storage media sanitization workflows",
        ],
        idealFor: [
          "Multi-department companies losing track of issued devices",
          "Finance teams planning predictable annual IT refresh budgets",
          "Organizations enforcing hardware accountability",
        ],
      },
      {
        id: "managed-ups",
        slug: "ups",
        title: "UPS",
        shortDesc: "Uninterruptible power protection sizing, deployment, and battery health care.",
        detailedOverview:
          "Protect servers, network racks, and critical workstations from voltage spikes, brownouts, and sudden outages through properly sized UPS deployment, load balancing, and scheduled battery testing.",
        keyDeliverables: [
          "Power load calculation and runtime sizing for racks and workstations",
          "Rack-mount and tower UPS installation with surge protection",
          "Automated graceful shutdown integration for servers and NAS units",
          "Periodic battery health diagnostics and replacement scheduling",
        ],
        idealFor: [
          "Offices in areas with power fluctuations or generator switchovers",
          "Server rooms, network closets, and billing counters",
          "Organizations safeguarding storage arrays from abrupt power loss",
        ],
      },
      {
        id: "managed-rack",
        slug: "rack",
        title: "Rack",
        shortDesc: "Clean server and network rack organization, airflow, and patch labeling.",
        detailedOverview:
          "Transform cluttered wiring closets into structured, maintainable equipment racks with disciplined cable dressing, clear port labeling, dual power distribution, and proper thermal airflow management.",
        keyDeliverables: [
          "Wall-mount and floor-standing rack installation and grounding",
          "Patch panel termination, horizontal cable managers, and color coding",
          "End-to-end port labeling matched to switch and wall-jack maps",
          "PDU organization and front-to-back cooling optimization",
        ],
        idealFor: [
          "Offices suffering from tangled patch cables and difficult tracing",
          "Server closets expanding with new switches, firewalls, or servers",
          "Facilities requiring clean, audit-ready IT infrastructure",
        ],
      },
      {
        id: "managed-access-control-system",
        slug: "access-control-system",
        title: "Access Control System",
        shortDesc: "Biometric, RFID, and door-controller IT integration for secure workplaces.",
        detailedOverview:
          "Deploy, connect, and maintain IP-based door controllers, RFID card readers, and biometric attendance terminals integrated with your corporate network and employee directory.",
        keyDeliverables: [
          "Access controller and biometric terminal network provisioning",
          "Card, PIN, and biometric user enrollment and schedule rules",
          "VLAN isolation and backup power integration for entry hardware",
          "Attendance log sync troubleshooting and controller firmware upkeep",
        ],
        idealFor: [
          "Offices securing server rooms, warehouses, and main entrances",
          "HR and operations teams needing reliable attendance device uptime",
          "Facilities unifying physical entry logs with IT network standards",
        ],
      },
    ],
  },
  {
    id: "network-management",
    slug: "network-management",
    categoryNumber: "02",
    title: "Networking",
    tagline: "High-availability wired, wireless, and perimeter networks engineered for speed.",
    summary:
      "Build a resilient network backbone across offices and floors with structured cabling, managed switching, enterprise Wi-Fi, segmented VLANs, and hardened firewall policies.",
    iconName: "Network",
    subServices: [
      {
        id: "net-network-setup",
        slug: "network-setup",
        title: "Network Setup",
        shortDesc: "End-to-end LAN and WAN architecture setup for reliable office connectivity.",
        detailedOverview:
          "Design and commission complete business networks from ISP handoff to desktop port, covering IP addressing schemes, DHCP/DNS structure, redundancy, and clean physical topology.",
        keyDeliverables: [
          "IP subnetting plan, gateway routing, and local DNS/DHCP setup",
          "Dual-ISP failover configuration for uninterrupted internet access",
          "Core-to-access switch topology and port allocation documentation",
          "End-to-end throughput, latency, and failover verification testing",
        ],
        idealFor: [
          "New offices establishing a dependable network from day one",
          "Businesses replacing ad-hoc consumer routers with business gear",
          "Multi-floor workplaces needing standardized IP architecture",
        ],
      },
      {
        id: "net-wifi-setup",
        slug: "wifi-setup",
        title: "Wi-Fi Setup",
        shortDesc: "Seamless, high-density wireless coverage with zero dead zones.",
        detailedOverview:
          "Eliminate dropped video calls and weak conference room signals through strategic access point placement, channel planning, band steering, and isolated corporate and guest SSIDs.",
        keyDeliverables: [
          "Floorplan RF coverage planning and PoE access point mounting",
          "Separate encrypted corporate, IoT, and captive-portal guest SSIDs",
          "Fast roaming (802.11r/k/v) tuning for uninterrupted floor movement",
          "Interference diagnostics and channel width optimization",
        ],
        idealFor: [
          "Open-plan offices, boardrooms, and multi-story workspaces",
          "High-density teams relying on cloud voice and video meetings",
          "Warehouses and hospitality venues needing wide wireless reach",
        ],
      },
      {
        id: "net-structured-cabling",
        slug: "structured-cabling",
        title: "Structured Cabling",
        shortDesc: "Certified Cat6/Cat6A and fiber cabling with clean termination and testing.",
        detailedOverview:
          "Install neatly routed copper and fiber backbone cabling between racks, workstations, ceiling access points, and IP endpoints, fully terminated at patch panels and verified for signal integrity.",
        keyDeliverables: [
          "Cat6 and Cat6A horizontal runs and fiber uplinks between closets",
          "Keystone jack, faceplate, and rack patch panel termination",
          "Conduit routing, cable tray dressing, and permanent laser labeling",
          "Continuity, wiremap, and gigabit/10G link certification checks",
        ],
        idealFor: [
          "Office fit-outs, renovations, and workstation additions",
          "Buildings experiencing intermittent link drops from legacy cables",
          "Sites upgrading backbone links to 10GbE fiber",
        ],
      },
      {
        id: "net-switch-configuration",
        slug: "switch-configuration",
        title: "Switch Configuration",
        shortDesc: "Managed Layer 2/Layer 3 switching, PoE budgets, and link aggregation.",
        detailedOverview:
          "Configure enterprise managed switches for predictable packet forwarding, loop protection, PoE power allocation to phones and access points, and high-bandwidth trunk uplinks.",
        keyDeliverables: [
          "Trunk port, LACP link aggregation, and Spanning Tree loop protection",
          "PoE/PoE+ power budgeting and priority rules for phones and APs",
          "QoS traffic prioritization for voice, video, and ERP traffic",
          "SNMP monitoring, storm control, and configuration backup archiving",
        ],
        idealFor: [
          "Offices scaling beyond unmanaged desktop switches",
          "Environments running VoIP phones, IP cameras, and Wi-Fi APs",
          "Networks requiring loop prevention and uplink redundancy",
        ],
      },
      {
        id: "net-router-configuration",
        slug: "router-configuration",
        title: "Router Configuration",
        shortDesc: "Enterprise routing, multi-WAN load balancing, and site-to-site VPN tunnels.",
        detailedOverview:
          "Configure business-class routers to manage static routes, dual-ISP failover, bandwidth shaping, and encrypted site-to-site tunnels connecting branch offices or cloud VPCs.",
        keyDeliverables: [
          "Multi-WAN failover and policy-based routing across ISP links",
          "Static routing, NAT rules, and port forwarding governance",
          "IPsec or WireGuard site-to-site VPN setup for branch connectivity",
          "Remote access VPN configuration with secure authentication",
        ],
        idealFor: [
          "Multi-branch businesses linking head office and remote sites",
          "Organizations requiring dual-ISP internet resilience",
          "Teams needing secure remote access to on-premise servers",
        ],
      },
      {
        id: "net-vlan",
        slug: "vlan",
        title: "VLAN",
        shortDesc: "Logical network segmentation isolating corporate, guest, voice, and IoT traffic.",
        detailedOverview:
          "Reduce broadcast congestion and contain lateral security risks by segmenting your single physical network into dedicated Virtual LANs for staff workstations, servers, VoIP, CCTV, and guests.",
        keyDeliverables: [
          "VLAN ID design and inter-VLAN routing rules on core switches/firewalls",
          "802.1Q tagging across switch uplinks and wireless access points",
          "Isolated subnets for guest Wi-Fi, IP cameras, and printers",
          "Access control lists restricting sensitive server VLAN reachability",
        ],
        idealFor: [
          "Businesses sharing offices with guests, contractors, or IoT gear",
          "Organizations strengthening internal network security boundaries",
          "VoIP deployments needing clean voice traffic separation",
        ],
      },
      {
        id: "net-network-troubleshooting",
        slug: "network-troubleshooting",
        title: "Network Troubleshooting",
        shortDesc: "Deep packet and link diagnostics to eliminate drops, latency, and loops.",
        detailedOverview:
          "Pinpoint elusive connectivity issues, intermittent packet loss, IP conflicts, DNS stalls, and broadcast storms using systematic layer-by-layer testing so your team regains predictable speed.",
        keyDeliverables: [
          "Physical cable, SFP transceiver, and port error counter inspection",
          "Packet capture, traceroute, and DHCP/DNS conflict isolation",
          "Bandwidth hog identification and asymmetric routing correction",
          "Clear diagnostic summary with permanent remediation actions",
        ],
        idealFor: [
          "Teams plagued by random disconnects or sluggish file transfers",
          "Offices experiencing VoIP jitter or VPN drop-offs",
          "Networks modified over time without clear documentation",
        ],
      },
      {
        id: "net-network-upgrade",
        slug: "network-upgrade",
        title: "Network Upgrade",
        shortDesc: "Zero-surprise modernization from aging 100Mbps/Wi-Fi 5 gear to high-speed fabrics.",
        detailedOverview:
          "Plan and execute smooth cutovers from bottlenecked legacy switches, routers, and access points to modern Wi-Fi 6/6E and multi-gigabit switching during scheduled off-hours windows.",
        keyDeliverables: [
          "Current bottleneck audit and hardware bill-of-materials planning",
          "Pre-staging and offline configuration of replacement switches and APs",
          "Staged weekend or after-hours cutover with rollback readiness",
          "Post-upgrade speed validation and updated network diagrams",
        ],
        idealFor: [
          "Growing teams outgrowing older switches or Wi-Fi capacity",
          "Offices moving to cloud-heavy workflows and higher ISP speeds",
          "Organizations retiring end-of-life networking equipment",
        ],
      },
      {
        id: "net-firewall",
        slug: "firewall",
        title: "Firewall",
        shortDesc: "Perimeter gateway firewall deployment, rule hygiene, and VPN enforcement.",
        detailedOverview:
          "Protect your network edge with properly sized next-generation firewalls configured for stateful packet inspection, web filtering, intrusion prevention, and tight outbound/inbound rule governance.",
        keyDeliverables: [
          "Firewall sizing, rack deployment, and high-availability pair setup",
          "Least-privilege firewall rulebase, NAT, and geo-blocking policies",
          "Web content filtering, application control, and SSL VPN setup",
          "Firmware patching, rule audits, and automated config backups",
        ],
        idealFor: [
          "Offices replacing basic ISP modems with enterprise security edges",
          "Companies needing compliant perimeter logging and VPN access",
          "Multi-site organizations standardizing gateway security policies",
        ],
      },
    ],
  },
  {
    id: "server-and-storage",
    slug: "server-and-storage",
    categoryNumber: "03",
    title: "Server & Storage",
    tagline: "Dependable on-premise compute, directory identity, virtualization, and resilient storage.",
    summary:
      "Architect, deploy, and maintain core server infrastructure, Active Directory domains, shared file systems, virtualization clusters, and immutable backup and tape archives.",
    iconName: "Server",
    subServices: [
      {
        id: "srv-server-installation",
        slug: "server-installation",
        title: "Server Installation",
        shortDesc: "Physical rack and tower server commissioning, RAID setup, and burn-in testing.",
        detailedOverview:
          "Commission enterprise tower and rack servers from unboxing to production readiness, including iDRAC/iLO out-of-band management, hardware RAID array initialization, and firmware baselines.",
        keyDeliverables: [
          "Rail mounting, dual-PSU cabling, and out-of-band management setup",
          "Hardware RAID level configuration (RAID 1, 5, 6, 10) and hot spares",
          "BIOS, storage controller, and NIC firmware alignment",
          "Stress testing, OS deployment, and environmental alert setup",
        ],
        idealFor: [
          "Businesses deploying new ERP, database, or file servers",
          "Offices refreshing aging five-year-old server hardware",
          "Server rooms requiring clean, documented hardware builds",
        ],
      },
      {
        id: "srv-windows-server",
        slug: "windows-server",
        title: "Windows Server",
        shortDesc: "Installation, role configuration, hardening, and lifecycle care for Windows Server.",
        detailedOverview:
          "Build and maintain stable Windows Server environments running core infrastructure roles, group policy administration, remote desktop services, and line-of-business databases.",
        keyDeliverables: [
          "Clean Windows Server installation, licensing, and CAL alignment",
          "DNS, DHCP, Print, and Remote Desktop Services role setup",
          "Security baseline hardening, Windows Defender, and firewall rules",
          "Event log health checks and scheduled maintenance patching",
        ],
        idealFor: [
          "Organizations running Windows-based ERP, Tally, or SQL workloads",
          "Offices migrating from unsupported legacy Windows Server editions",
          "IT teams needing dependable server administration support",
        ],
      },
      {
        id: "srv-active-directory",
        slug: "active-directory",
        title: "Active Directory",
        shortDesc: "Centralized directory design, Group Policy automation, and identity hygiene.",
        detailedOverview:
          "Organize users, computers, security groups, and Group Policy Objects (GPOs) in a clean Active Directory hierarchy that enforces security baselines and simplifies IT administration.",
        keyDeliverables: [
          "Organizational Unit (OU) structure aligned to departments and devices",
          "Group Policy Objects for drive mapping, security, and lock screens",
          "Kerberos/LDAP health checks and stale account cleanup",
          "Hybrid identity synchronization readiness with Microsoft Entra ID",
        ],
        idealFor: [
          "Workplaces moving away from unmanaged workgroup PCs",
          "Companies enforcing uniform desktop security and password rules",
          "Growing teams needing centralized login management",
        ],
      },
      {
        id: "srv-domain-controller",
        slug: "domain-controller",
        title: "Domain Controller",
        shortDesc: "Resilient primary and secondary domain controllers with healthy replication.",
        detailedOverview:
          "Ensure authentication never becomes a single point of failure by deploying redundant Domain Controllers, verifying AD DS and SYSVOL replication, and keeping FSMO roles cleanly managed.",
        keyDeliverables: [
          "Primary and secondary Domain Controller promotion and DNS integration",
          "AD site, subnet, and DFS-R SYSVOL replication diagnostics",
          "FSMO role verification and NTP time synchronization hierarchy",
          "System-state backup verification and safe DC retirement/demotion",
        ],
        idealFor: [
          "Offices running only a single Domain Controller today",
          "Multi-site companies authenticating branch offices locally",
          "Environments experiencing slow logins or replication warnings",
        ],
      },
      {
        id: "srv-file-server",
        slug: "file-server",
        title: "File Server",
        shortDesc: "Structured shared network folders with granular NTFS permissions and quotas.",
        detailedOverview:
          "Provide fast, organized shared file access across departments with clear NTFS/SMB permission inheritance, shadow copies for quick self-recovery, and storage quota controls.",
        keyDeliverables: [
          "Departmental share architecture and DFS Namespace organization",
          "Least-privilege NTFS and share permissions with access-based enumeration",
          "Volume Shadow Copy (VSS) snapshots for rapid file rollback",
          "Storage quotas, file screening, and migration from legacy shares",
        ],
        idealFor: [
          "Teams collaborating on large CAD, finance, or media files locally",
          "Businesses replacing messy shared drives with governed permissions",
          "Offices needing fast on-LAN file throughput",
        ],
      },
      {
        id: "srv-backup-server",
        slug: "backup-server",
        title: "Backup Server",
        shortDesc: "Dedicated on-premise backup servers with 3-2-1 scheduling and restore drills.",
        detailedOverview:
          "Protect servers, virtual machines, and critical databases with dedicated backup repositories, automated incremental schedules, immutable local copies, and regular test restores.",
        keyDeliverables: [
          "Dedicated backup server sizing and backup software deployment",
          "3-2-1 backup policy design (local, secondary/offsite, immutable)",
          "Application-aware backups for SQL, Active Directory, and VMs",
          "Scheduled restore verification drills and alert notifications",
        ],
        idealFor: [
          "Businesses protecting on-premise servers against ransomware or failure",
          "Organizations requiring verifiable Recovery Point and Time Objectives",
          "Teams moving beyond manual external hard drive copies",
        ],
      },
      {
        id: "srv-nas",
        slug: "nas",
        title: "NAS",
        shortDesc: "Network Attached Storage setup for shared files, backups, and surveillance.",
        detailedOverview:
          "Deploy and harden business NAS appliances from leading vendors for centralized file sharing, local backup targets, snapshot protection, and multi-office sync without full server overhead.",
        keyDeliverables: [
          "NAS drive population, RAID/SHR configuration, and SSD caching setup",
          "SMB/NFS share configuration integrated with Active Directory",
          "Immutable local snapshots and encrypted cloud/offsite replication",
          "UPS USB integration and SMART disk health alert setup",
        ],
        idealFor: [
          "Small and mid-sized offices needing affordable shared storage",
          "Design and media teams working with large project assets",
          "Locations needing a dedicated local backup target appliance",
        ],
      },
      {
        id: "srv-storage",
        slug: "storage",
        title: "Storage",
        shortDesc: "Enterprise SAN, direct-attached, and tiered storage expansion and tuning.",
        detailedOverview:
          "Scale capacity and IOPS cleanly across your compute environment through SAN provisioning, iSCSI/Fibre Channel multipathing, NVMe tiering, and proactive disk health management.",
        keyDeliverables: [
          "Capacity, throughput, and IOPS assessment for workload growth",
          "iSCSI/SAS/FC storage provisioning and multipath I/O configuration",
          "LUN expansion, volume alignment, and storage pool rebalancing",
          "Proactive drive wear monitoring and non-disruptive disk swaps",
        ],
        idealFor: [
          "Virtualization hosts and database servers needing high IOPS",
          "Companies running out of disk space on production arrays",
          "IT teams seeking resilient shared storage for server clusters",
        ],
      },
      {
        id: "srv-virtualization",
        slug: "virtualization",
        title: "Virtualization",
        shortDesc: "Hyper-V and VMware virtualization design, P2V migration, and host management.",
        detailedOverview:
          "Consolidate physical servers onto efficient virtual hosts to cut power, rack space, and recovery times while gaining snapshots, live migration, and rapid server provisioning.",
        keyDeliverables: [
          "Hyper-V or VMware ESXi host deployment and virtual switch setup",
          "Physical-to-Virtual (P2V) server consolidation with minimal downtime",
          "VM resource allocation, snapshot hygiene, and datastore monitoring",
          "VM-level replication and failover readiness between hosts",
        ],
        idealFor: [
          "Companies running multiple underutilized physical servers",
          "Teams needing fast VM cloning, testing sandboxes, and rollbacks",
          "Businesses modernizing legacy server rooms",
        ],
      },
      {
        id: "srv-tape-drive-and-library",
        slug: "tape-drive-and-library",
        title: "Tape Drive & Library",
        shortDesc: "LTO tape drive and autoloader deployment for air-gapped long-term archiving.",
        detailedOverview:
          "Establish true physical air-gapped ransomware defense and multi-year compliance archiving using LTO tape drives and automated libraries integrated with your backup schedule.",
        keyDeliverables: [
          "SAS/Fibre Channel LTO drive and library installation and driver setup",
          "Media pool rotation, barcode labeling, and retention scheduling",
          "Backup job integration for offline vaulting and compliance archives",
          "Drive cleaning schedules and periodic tape restore verification",
        ],
        idealFor: [
          "Regulated industries requiring multi-year offline retention",
          "Organizations adding air-gapped ransomware recovery layers",
          "Enterprises archiving large historical datasets cost-effectively",
        ],
      },
    ],
  },
  {
    id: "cloud-services",
    slug: "cloud-services",
    categoryNumber: "04",
    title: "Cloud Services",
    tagline: "Seamless Microsoft 365, Google Workspace, Azure, and AWS operations.",
    summary:
      "Modernize collaboration, cloud infrastructure, data resilience, and software licensing with structured migrations, security hardening, and ongoing cloud administration.",
    iconName: "Cloud",
    subServices: [
      {
        id: "cld-microsoft-365",
        slug: "microsoft-365",
        title: "Microsoft 365",
        shortDesc: "Tenant setup, Exchange Online, Teams, SharePoint, and Defender governance.",
        detailedOverview:
          "Deploy and administer Microsoft 365 across your organization with clean domain DNS records, SharePoint document libraries, Teams governance, conditional access, and tenant security hardening.",
        keyDeliverables: [
          "Tenant provisioning with SPF, DKIM, and DMARC email authentication",
          "Exchange Online mailboxes, shared mailboxes, and distribution groups",
          "SharePoint Online and OneDrive structured team storage migration",
          "Conditional access, MFA enforcement, and Microsoft Secure Score uplift",
        ],
        idealFor: [
          "Businesses standardizing on Outlook, Teams, and Office apps",
          "Organizations moving away from on-premise mail servers",
          "Teams wanting clean SharePoint collaboration without file sprawl",
        ],
      },
      {
        id: "cld-google-workspace",
        slug: "google-workspace",
        title: "Google Workspace",
        shortDesc: "Business Gmail, Shared Drives, Calendar, and Workspace admin management.",
        detailedOverview:
          "Configure and support Google Workspace for fast cloud-native collaboration, covering organizational units, Shared Drives permission hygiene, email routing, and endpoint security policies.",
        keyDeliverables: [
          "Domain verification, MX routing, and SPF/DKIM/DMARC hardening",
          "Organizational Unit policies, Shared Drives structure, and DLP rules",
          "2-Step Verification enforcement and third-party OAuth app audits",
          "User lifecycle administration and Google Vault retention setup",
        ],
        idealFor: [
          "Fast-moving startups, agencies, and cloud-first enterprises",
          "Teams collaborating heavily in Docs, Sheets, Meet, and Drive",
          "Businesses seeking disciplined admin control over Workspace data",
        ],
      },
      {
        id: "cld-azure",
        slug: "azure",
        title: "Azure",
        shortDesc: "Microsoft Azure VMs, virtual networks, Entra ID, and hybrid cloud integration.",
        detailedOverview:
          "Architect and manage Microsoft Azure workloads including cloud virtual machines, Azure Virtual Networks, site-to-site VPN gateways, Entra ID hybrid identity, and cost governance.",
        keyDeliverables: [
          "Azure subscription, resource group, and RBAC governance setup",
          "Virtual Machine sizing, VNet subnetting, and NSG firewall rules",
          "Site-to-site VPN linking office networks with Azure workloads",
          "Azure Monitor alerts, budget thresholds, and reserved cost optimization",
        ],
        idealFor: [
          "Companies hosting ERP, line-of-business apps, or RDS in Azure",
          "Microsoft-centric organizations extending on-premise AD to cloud",
          "Teams wanting predictable Azure governance and spend control",
        ],
      },
      {
        id: "cld-aws",
        slug: "aws",
        title: "AWS",
        shortDesc: "AWS EC2, S3, VPC networking, IAM hardening, and operational reliability.",
        detailedOverview:
          "Build and maintain secure Amazon Web Services environments covering EC2 compute, S3 object storage, isolated VPC architectures, IAM least-privilege roles, and automated backup snapshots.",
        keyDeliverables: [
          "Multi-tier VPC architecture, subnets, NAT gateways, and security groups",
          "EC2 instance provisioning, EBS snapshot policies, and AMI hygiene",
          "IAM role hardening, MFA enforcement, and CloudTrail audit logging",
          "S3 lifecycle policies, bucket encryption, and cost right-sizing",
        ],
        idealFor: [
          "Businesses running custom web applications, APIs, or SaaS workloads",
          "Teams hosting scalable Linux or Windows servers in the cloud",
          "Organizations seeking disciplined AWS security and cost hygiene",
        ],
      },
      {
        id: "cld-cloud-backup",
        slug: "cloud-backup",
        title: "Cloud Backup",
        shortDesc: "Automated offsite and SaaS backups for M365, Google Workspace, and servers.",
        detailedOverview:
          "Protect critical business data beyond native recycle bins with automated cloud-to-cloud backups for Microsoft 365 and Google Workspace plus encrypted offsite backups for on-premise servers.",
        keyDeliverables: [
          "Independent daily backups for Exchange, SharePoint, OneDrive, and Drive",
          "Encrypted offsite replication for local servers, NAS, and databases",
          "Point-in-time granular item recovery without overwriting live data",
          "Retention policy governance and routine test restore validation",
        ],
        idealFor: [
          "Organizations safeguarding SaaS emails and drives against deletion",
          "Businesses meeting offsite disaster recovery compliance mandates",
          "Teams protecting against ransomware targeting local backups",
        ],
      },
      {
        id: "cld-email-migration",
        slug: "email-migration",
        title: "Email Migration",
        shortDesc: "Zero-data-loss mailbox, calendar, and contact cutovers between platforms.",
        detailedOverview:
          "Migrate mailboxes cleanly from cPanel, IMAP, on-premise Exchange, Zoho, or legacy hosts into Microsoft 365 or Google Workspace with staged pre-syncs and zero lost messages.",
        keyDeliverables: [
          "Pre-migration mailbox inventory, size audit, and DNS TTL lowering",
          "Incremental pre-stage sync of mail, folders, calendars, and contacts",
          "Coordinated MX cutover window and Outlook/mobile client reconfiguration",
          "Post-migration delta sync and legacy mail archive verification",
        ],
        idealFor: [
          "Companies upgrading from basic webmail hosting to M365 or Google",
          "Merging or divesting businesses consolidating email domains",
          "Teams switching cloud productivity providers without downtime",
        ],
      },
      {
        id: "cld-cloud-storage",
        slug: "cloud-storage",
        title: "Cloud Storage",
        shortDesc: "Secure cloud file repositories, sync governance, and permission structuring.",
        detailedOverview:
          "Replace fragmented USB drives and unstructured shared folders with governed cloud storage across SharePoint, OneDrive, Google Drive, Azure Files, or S3 with clean access controls.",
        keyDeliverables: [
          "Folder taxonomy design and permission migration from local servers",
          "External sharing restrictions, link expiry, and guest access policies",
          "Desktop sync client deployment with Files On-Demand bandwidth care",
          "Cold-tier archival strategies for infrequently accessed records",
        ],
        idealFor: [
          "Distributed teams needing reliable anytime access to company files",
          "Companies retiring aging local file servers",
          "Organizations tightening control over external file sharing",
        ],
      },
      {
        id: "cld-license-purchases-and-renewal",
        slug: "license-purchases-and-renewal",
        title: "License purchases and Renewal",
        shortDesc: "Right-sized cloud and software procurement, tracking, and timely renewals.",
        detailedOverview:
          "Eliminate wasted unused seats and surprise renewal lapses with centralized procurement, tier optimization, and proactive renewal management across Microsoft, Google, security, and business tools.",
        keyDeliverables: [
          "Current license utilization audit to remove dormant or duplicate seats",
          "Guidance on selecting optimal M365, Workspace, and OS licensing tiers",
          "Consolidated renewal calendar with proactive advance alerts",
          "Smooth seat scaling as headcount expands or adjusts",
        ],
        idealFor: [
          "Companies overpaying for mismatched or unused SaaS plans",
          "Finance and IT teams consolidating fragmented vendor renewals",
          "Businesses onboarding seasonal or growing project teams",
        ],
      },
    ],
  },
  {
    id: "cybersecurity",
    slug: "cybersecurity",
    categoryNumber: "05",
    title: "Cybersecurity",
    tagline: "Layered endpoint, perimeter, identity, and email defense for modern businesses.",
    summary:
      "Defend your endpoints, user credentials, email channels, and networks against ransomware, phishing, and unauthorized access with practical security controls and assessment-led hardening.",
    iconName: "Shield",
    subServices: [
      {
        id: "sec-antivirus",
        slug: "antivirus",
        title: "Antivirus",
        shortDesc: "Managed business antivirus protecting workstations and servers from malware.",
        detailedOverview:
          "Replace unmanaged consumer tools with centrally monitored business antivirus featuring real-time signature and heuristic scanning, scheduled sweeps, and instant quarantine alerts.",
        keyDeliverables: [
          "Central console deployment across desktops, laptops, and servers",
          "Automated definition updates and tamper-protection enforcement",
          "USB and removable media scanning controls",
          "Centralized alert triage and infected file quarantine remediation",
        ],
        idealFor: [
          "Small and mid-sized offices needing reliable managed malware defense",
          "Workplaces moving away from inconsistent free antivirus software",
          "Teams handling frequent external documents and removable drives",
        ],
      },
      {
        id: "sec-endpoint-protection",
        slug: "endpoint-protection",
        title: "Endpoint Protection",
        shortDesc: "Behavioral EDR/EPP defense against ransomware, fileless attacks, and exploits.",
        detailedOverview:
          "Go beyond traditional signatures with modern Endpoint Protection and Detection that monitors process behavior, blocks ransomware encryption attempts, and isolates compromised hosts rapidly.",
        keyDeliverables: [
          "Next-gen EPP/EDR agent deployment with behavioral exploit blocking",
          "Ransomware rollback and automated host isolation policies",
          "Device control policies for external storage and peripheral interfaces",
          "Continuous threat telemetry review and incident cleanup",
        ],
        idealFor: [
          "Organizations handling sensitive financial, client, or IP data",
          "Remote and hybrid fleets operating outside office firewalls",
          "Businesses meeting cyber insurance security requirements",
        ],
      },
      {
        id: "sec-firewall",
        slug: "firewall",
        title: "Firewall",
        shortDesc: "Deep packet inspection, IPS/IDS, and strict perimeter traffic enforcement.",
        detailedOverview:
          "Inspect inbound and outbound traffic at the network gateway with intrusion prevention, malicious IP blocking, application filtering, and hardened remote VPN access policies.",
        keyDeliverables: [
          "Next-generation firewall policy hardening and IPS/IDS activation",
          "Strict egress filtering to block command-and-control callbacks",
          "Automated threat feed updates and suspicious connection alerting",
          "Periodic firewall rulebase cleanup and configuration backups",
        ],
        idealFor: [
          "Offices protecting local servers and workstations at the gateway",
          "Companies securing remote branch and mobile VPN connectivity",
          "Workplaces enforcing web safety and category filtering",
        ],
      },
      {
        id: "sec-email-security",
        slug: "email-security",
        title: "Email Security",
        shortDesc: "Anti-phishing, spoofing defense, and safe-link/attachment filtering.",
        detailedOverview:
          "Stop business email compromise, credential harvesting, and malicious attachments before they reach employee inboxes through strict domain authentication and advanced threat filtering.",
        keyDeliverables: [
          "Full SPF, DKIM, and DMARC enforcement with reporting setup",
          "Anti-phishing, impersonation protection, and safe attachment sandboxing",
          "External sender banners and malicious URL rewrite protections",
          "Compromised mailbox remediation and inbox rule audits",
        ],
        idealFor: [
          "Finance, HR, and executive teams targeted by phishing and BEC",
          "Organizations on Microsoft 365 or Google Workspace",
          "Companies improving domain deliverability and anti-spoofing posture",
        ],
      },
      {
        id: "sec-backup",
        slug: "backup",
        title: "Backup",
        shortDesc: "Immutable, ransomware-resilient backup architecture and recovery testing.",
        detailedOverview:
          "Make backup your last line of cyber defense with isolated credentials, immutable storage locks that prevent attacker deletion, and verified bare-metal and file-level recovery.",
        keyDeliverables: [
          "Air-gapped or immutable backup repository implementation",
          "Separate backup admin credentials outside the primary domain",
          "Automated encryption at rest and in transit for all backup sets",
          "Documented disaster recovery runbooks and scheduled restore tests",
        ],
        idealFor: [
          "Businesses building true resilience against ransomware encryption",
          "Organizations with critical local databases and file shares",
          "Teams needing reliable recovery guarantees after an incident",
        ],
      },
      {
        id: "sec-mfa",
        slug: "mfa",
        title: "MFA",
        shortDesc: "Organization-wide Multi-Factor Authentication across email, VPN, and apps.",
        detailedOverview:
          "Block stolen-password breaches by rolling out phishing-resistant Multi-Factor Authentication across Microsoft 365, Google Workspace, VPN gateways, servers, and critical business SaaS tools.",
        keyDeliverables: [
          "Phishing-resistant authenticator app and hardware key rollout",
          "Conditional access rules blocking legacy unsecured login protocols",
          "Break-glass emergency admin account protection and recovery codes",
          "User onboarding guides for smooth adoption across all staff",
        ],
        idealFor: [
          "Every business protecting email, cloud drives, and VPN access",
          "Remote teams logging in from varied networks and devices",
          "Companies fulfilling mandatory audit and insurance controls",
        ],
      },
      {
        id: "sec-security-assessment",
        slug: "security-assessment",
        title: "Security Assessment",
        shortDesc: "Structured posture review exposing configuration gaps and practical priorities.",
        detailedOverview:
          "Evaluate your endpoints, Active Directory, cloud tenants, firewalls, backup integrity, and user permissions to deliver a prioritized, jargon-free remediation roadmap.",
        keyDeliverables: [
          "Configuration review of cloud tenants, AD, endpoints, and perimeter",
          "Identification of stale accounts, open ports, and missing MFA",
          "Backup recoverability and patch compliance verification",
          "Prioritized executive risk summary and actionable remediation plan",
        ],
        idealFor: [
          "Leadership teams wanting an honest baseline of current IT risk",
          "Growing companies preparing for client security questionnaires",
          "Businesses onboarding into managed cybersecurity services",
        ],
      },
      {
        id: "sec-soc",
        slug: "soc",
        title: "SOC",
        shortDesc: "24/7 Security Operations Center monitoring and guided threat containment.",
        detailedOverview:
          "Continuous around-the-clock Security Operations Center surveillance that correlates endpoint, identity, and network telemetry to investigate suspicious alerts and contain active threats.",
        keyDeliverables: [
          "24/7 analyst-monitored alert triage and threat correlation",
          "Rapid incident escalation and guided host or account containment",
          "Threat hunting across endpoint and cloud identity telemetry",
          "Monthly security posture and incident response summaries",
        ],
        idealFor: [
          "Enterprises requiring continuous off-hours threat monitoring",
          "Regulated organizations with strict detection SLA mandates",
          "IT teams scaling beyond internal security monitoring bandwidth",
        ],
        comingSoon: true,
      },
      {
        id: "sec-siem",
        slug: "siem",
        title: "SIEM",
        shortDesc: "Centralized Security Information and Event Management log correlation.",
        detailedOverview:
          "Aggregate, normalize, and retain security logs from firewalls, servers, cloud tenants, and endpoints in a centralized SIEM platform for real-time correlation rules and compliance reporting.",
        keyDeliverables: [
          "Log ingestion pipelines from firewalls, AD, M365, and endpoints",
          "Custom correlation rules detecting anomalous logins and lateral moves",
          "Searchable long-term log retention for forensic and audit needs",
          "Compliance dashboards and automated anomaly notifications",
        ],
        idealFor: [
          "Organizations facing ISO 27001, SOC 2, or regulatory log mandates",
          "Multi-site environments consolidating fragmented security logs",
          "Security teams requiring deep forensic timeline visibility",
        ],
        comingSoon: true,
      },
      {
        id: "sec-penetration-testing",
        slug: "penetration-testing",
        title: "Penetration Testing",
        shortDesc: "Authorized simulated attacks across networks and web apps to uncover exploits.",
        detailedOverview:
          "Test real-world resilience before attackers do through controlled external, internal, and web application penetration tests that validate exploitable weaknesses and guide fixes.",
        keyDeliverables: [
          "External perimeter, internal network, and web application testing",
          "Proof-of-concept findings ranked by real business exploitability",
          "Developer and infrastructure remediation walkthroughs",
          "Verification re-testing and attestation report after fixes",
        ],
        idealFor: [
          "Businesses launching customer-facing web portals or APIs",
          "Companies satisfying enterprise client vendor security audits",
          "Organizations validating firewall and segmentation effectiveness",
        ],
        comingSoon: true,
      },
      {
        id: "sec-advanced-security-services",
        slug: "advanced-security-services",
        title: "Advanced Security Services",
        shortDesc: "Specialized threat hunting, zero-trust architecture, and compliance advisory.",
        detailedOverview:
          "Comprehensive advanced security programs encompassing Zero Trust network architecture, compliance readiness, incident response retainers, and tailored security engineering.",
        keyDeliverables: [
          "Zero Trust identity and micro-segmentation architecture design",
          "Incident response tabletop exercises and playbook engineering",
          "Compliance framework alignment and gap closure engineering",
          "Dedicated virtual CISO advisory for complex enterprise programs",
        ],
        idealFor: [
          "Mature enterprises advancing beyond foundational security controls",
          "Organizations executing multi-year Zero Trust transformations",
          "High-compliance industries requiring bespoke security architecture",
        ],
        comingSoon: true,
      },
    ],
  },
  {
    id: "it-infrastructure-projects",
    slug: "it-infrastructure-projects",
    categoryNumber: "06",
    title: "IT Infrastructure Projects",
    tagline: "Turnkey office build-outs, relocations, server rooms, CCTV, and AV deployments.",
    summary:
      "Deliver complex infrastructure rollouts on schedule and within budget, from greenfield office IT setups and zero-downtime relocations to server rooms, CCTV, and data center builds.",
    iconName: "Building2",
    subServices: [
      {
        id: "inf-new-office-it-setup",
        slug: "new-office-it-setup",
        title: "New Office IT Setup",
        shortDesc: "Complete turnkey IT build-out for brand-new offices and branch sites.",
        detailedOverview:
          "Take a bare shell office to day-one operational readiness by coordinating ISP provisioning, structured cabling, racks, Wi-Fi, workstations, printers, and access control under one project plan.",
        keyDeliverables: [
          "Site survey, floorplan port mapping, and infrastructure BOM",
          "Structured cabling, rack build, firewall, switching, and Wi-Fi",
          "Workstation, printer, conferencing, and access control commissioning",
          "Complete handover documentation and as-built network diagrams",
        ],
        idealFor: [
          "Companies opening new headquarters or regional branch offices",
          "Startups moving into their first dedicated commercial space",
          "Operations leaders wanting a single accountable IT contractor",
        ],
      },
      {
        id: "inf-office-relocation",
        slug: "office-relocation",
        title: "Office Relocation",
        shortDesc: "Planned IT decommissioning, safe transit, and weekend cutover to your new site.",
        detailedOverview:
          "Move servers, network racks, workstations, and telecom lines from your old office to the new site over planned weekend windows so employees log in seamlessly on Monday morning.",
        keyDeliverables: [
          "Pre-move asset inventory, labeling, and new-site cabling readiness",
          "Safe de-racking, anti-static packing, and insured hardware transit",
          "Re-racking, ISP cutover, DNS/VPN updates, and desk-by-desk setup",
          "First-day-back floor support to resolve any user setup needs",
        ],
        idealFor: [
          "Businesses relocating offices without halting weekday operations",
          "IT teams lacking spare hands for physical de-rack and re-patch",
          "Growing companies transitioning into larger commercial floors",
        ],
      },
      {
        id: "inf-network-setup",
        slug: "network-setup",
        title: "Network Setup",
        shortDesc: "Project-grade multi-floor LAN, fiber backbone, and gateway deployment.",
        detailedOverview:
          "Engineer and deploy project-scale campus and multi-floor office networks with redundant core switching, clean fiber uplinks, segmented VLANs, and verified throughput across every zone.",
        keyDeliverables: [
          "Campus/floor network topology and IP segmentation design",
          "Core and distribution switch stacking with fiber uplinks",
          "Dual-WAN router and firewall commissioning with failover testing",
          "Full port matrix documentation and baseline performance report",
        ],
        idealFor: [
          "Large office build-outs and warehouse facilities",
          "Multi-floor buildings needing high-speed inter-floor backbones",
          "Infrastructure refreshes replacing fragmented legacy networks",
        ],
      },
      {
        id: "inf-server-room",
        slug: "server-room",
        title: "Server Room",
        shortDesc: "Dedicated server room build-outs covering racks, power, cooling, and security.",
        detailedOverview:
          "Construct clean, reliable on-premise server rooms engineered with locked 42U racks, dual-feed UPS power, precision cooling awareness, environmental sensors, and biometric access.",
        keyDeliverables: [
          "Server room layout planning for racks, clearances, and airflow",
          "Rack installation, dual PDUs, UPS backup, and neat cable trays",
          "Temperature, humidity, and water-leak alerting integration",
          "Physical access control and CCTV coverage for the server room",
        ],
        idealFor: [
          "Organizations centralizing local servers and core network racks",
          "Facilities upgrading makeshift closets into proper server rooms",
          "Businesses meeting physical security audit standards",
        ],
      },
      {
        id: "inf-wifi-deployment",
        slug: "wifi-deployment",
        title: "Wi-Fi Deployment",
        shortDesc: "Large-scale predictive RF survey, cabling, and enterprise Wi-Fi rollouts.",
        detailedOverview:
          "Deliver consistent high-capacity wireless coverage across entire office floors, auditoriums, and warehouses through heatmap surveys, PoE cabling, ceiling AP mounting, and controller tuning.",
        keyDeliverables: [
          "Predictive and post-install wireless coverage and capacity surveys",
          "Cat6A ceiling runs and tidy access point mounting across zones",
          "Centralized controller or cloud-managed AP provisioning",
          "Roaming, channel reuse, and high-density client validation",
        ],
        idealFor: [
          "Multi-floor corporate campuses, clinics, and co-working spaces",
          "Warehouses deploying handheld barcode and inventory scanners",
          "Event halls and training centers supporting hundreds of devices",
        ],
      },
      {
        id: "inf-cctv-infrastructure",
        slug: "cctv-infrastructure",
        title: "CCTV Infrastructure",
        shortDesc: "IP camera networks, NVR storage sizing, and secure remote viewing.",
        detailedOverview:
          "Design and install commercial IP surveillance systems with strategic camera angles, dedicated PoE switching, retention-sized NVR storage, VLAN isolation, and encrypted remote monitoring.",
        keyDeliverables: [
          "Blind-spot site survey and indoor/outdoor IP camera placement",
          "Dedicated PoE cabling, surveillance VLAN, and UPS-backed NVR setup",
          "30-to-90 day storage retention sizing and motion alert tuning",
          "Hardened mobile and desktop viewing access with audit logs",
        ],
        idealFor: [
          "Offices, retail stores, warehouses, and manufacturing plants",
          "Facilities upgrading blurry analog cameras to HD IP systems",
          "Organizations requiring isolated, secure surveillance networks",
        ],
      },
      {
        id: "inf-firewall-deployment",
        slug: "firewall-deployment",
        title: "Firewall Deployment",
        shortDesc: "High-availability perimeter firewall migrations and multi-site VPN builds.",
        detailedOverview:
          "Plan and execute enterprise firewall deployments and active-passive HA cutovers across headquarters and branch locations with clean rule migration, VPN tunnels, and zero prolonged outage.",
        keyDeliverables: [
          "Legacy firewall rule audit, cleanup, and object translation",
          "Active-passive HA cluster staging and ISP/switch failover wiring",
          "Site-to-site IPsec mesh and SSL/MFA remote VPN commissioning",
          "Cutover execution, throughput verification, and rulebase docs",
        ],
        idealFor: [
          "Companies upgrading edge security capacity for faster fiber links",
          "Multi-branch businesses standardizing security appliances",
          "Organizations migrating from unsupported firewall vendors",
        ],
      },
      {
        id: "inf-data-center-solutions",
        slug: "data-center-solutions",
        title: "Data Center Solutions",
        shortDesc: "Structured rack architecture, redundant power, and colocation deployment.",
        detailedOverview:
          "Execute high-reliability private server room and colocation cage deployments with redundant top-of-rack switching, A+B power feeds, fiber cross-connects, and out-of-band management.",
        keyDeliverables: [
          "Rack elevation planning, A/B power balancing, and hot/cold aisle discipline",
          "Top-of-rack 10G/25G/40G switching and structured fiber patching",
          "Compute cluster, SAN storage, and dedicated OOB management setup",
          "Commissioning checklists, labeling standards, and handover packs",
        ],
        idealFor: [
          "Enterprises building private data centers or colocation racks",
          "Organizations migrating core servers to Tier-3 colocation facilities",
          "Workloads demanding redundant power and network fabric paths",
        ],
      },
      {
        id: "inf-av-solutions",
        slug: "av-solutions",
        title: "AV Solutions",
        shortDesc: "Boardroom video conferencing, commercial displays, and huddle room AV.",
        detailedOverview:
          "Equip conference rooms, boardrooms, and town-hall spaces with crisp commercial displays, auto-framing conferencing bars, ceiling microphones, wireless presentation, and clean cable management.",
        keyDeliverables: [
          "Room acoustics and display sizing evaluation for huddle to boardroom",
          "Teams/Zoom Room appliances, cameras, mics, and DSP audio setup",
          "Hidden in-table HDMI/USB-C connectivity and wireless casting",
          "One-touch user guides and reliable network QoS prioritization",
        ],
        idealFor: [
          "Hybrid offices running frequent client and cross-branch video calls",
          "Executive boardrooms upgrading clunky projector and cable setups",
          "Training rooms and collaborative town-hall venues",
        ],
      },
    ],
  },
  {
    id: "hardware-solutions",
    slug: "hardware-solutions",
    categoryNumber: "07",
    title: "Hardware Solutions",
    tagline: "Genuine enterprise laptops, desktops, servers, storage, and power equipment.",
    summary:
      "Source, configure, and deploy the right business-grade hardware tailored to your workloads, complete with OEM warranty alignment, pre-imaging, and lifecycle support.",
    iconName: "Monitor",
    subServices: [
      {
        id: "hw-laptop",
        slug: "laptop",
        title: "Laptop",
        shortDesc: "Business-class laptops sized for executives, developers, and field teams.",
        detailedOverview:
          "Procure and deploy durable commercial laptops with standardized CPU, RAM, NVMe storage, and docking compatibility, delivered pre-imaged and ready for immediate employee productivity.",
        keyDeliverables: [
          "Role-based hardware spec matching across standard and power users",
          "Genuine commercial-series laptops with multi-year OEM warranties",
          "Pre-deployment OS imaging, BIOS updates, and asset tagging",
          "Docking station and multi-display compatibility verification",
        ],
        idealFor: [
          "Companies standardizing employee laptop fleets",
          "Engineering, finance, and creative teams needing reliable mobility",
          "Businesses replacing consumer-grade laptops with commercial models",
        ],
      },
      {
        id: "hw-desktop",
        slug: "desktop",
        title: "Desktop",
        shortDesc: "Reliable small-form-factor and tower desktops for high-uptime offices.",
        detailedOverview:
          "Supply and configure quiet, serviceable business desktops and high-core workstations built for 8-to-24 hour office, counter, or engineering workloads with clean upgrade paths.",
        keyDeliverables: [
          "Mini-PC, SFF, and tower desktop sourcing tailored to desk space",
          "Multi-monitor graphics support and fast NVMe storage configurations",
          "Domain enrollment, corporate software loading, and desk installation",
          "3-to-5 year on-site OEM warranty coordination",
        ],
        idealFor: [
          "Operations, accounting, call center, and CAD workstations",
          "Fixed desk roles prioritizing longevity and easy serviceability",
          "Billing counters and reception desks needing compact PCs",
        ],
      },
      {
        id: "hw-server",
        slug: "server",
        title: "Server",
        shortDesc: "Enterprise tower and rack servers sized accurately for your workloads.",
        detailedOverview:
          "Select, procure, and commission genuine enterprise servers with balanced CPU cores, ECC memory, hot-swap RAID drives, and redundant power supplies matched to your virtualization or ERP goals.",
        keyDeliverables: [
          "Workload sizing for CPU, ECC RAM, IOPS, and future expansion",
          "OEM rack and tower server procurement with 24/7 support SLAs",
          "Redundant power, hardware RAID, and out-of-band management inclusion",
          "Rack mounting, burn-in verification, and OS readiness",
        ],
        idealFor: [
          "Organizations deploying new on-premise ERP, SQL, or VM hosts",
          "Offices retiring out-of-warranty, high-risk legacy servers",
          "IT teams building redundant dual-host infrastructure",
        ],
      },
      {
        id: "hw-monitor",
        slug: "monitor",
        title: "Monitor",
        shortDesc: "Ergonomic IPS, ultrawide, and USB-C hub monitors for productive desks.",
        detailedOverview:
          "Equip workspaces with flicker-free, height-adjustable business displays, including USB-C power-delivery docking monitors that reduce desk clutter and support dual-screen productivity.",
        keyDeliverables: [
          "24-inch, 27-inch QHD, 4K, and ultrawide monitor sourcing",
          "Ergonomic tilt/swivel/height stands and VESA monitor arm mounting",
          "USB-C single-cable display, data, and laptop charging setups",
          "Color-accurate panels for design, CAD, and financial modeling",
        ],
        idealFor: [
          "Analysts, developers, and designers using multi-screen workflows",
          "Modern hot-desking offices standardizing USB-C docking displays",
          "Organizations upgrading dim or aging office monitors",
        ],
      },
      {
        id: "hw-ups",
        slug: "ups",
        title: "UPS",
        shortDesc: "Line-interactive and online double-conversion UPS systems for critical loads.",
        detailedOverview:
          "Supply dependable UPS hardware ranging from desktop battery backups to rack-mounted online double-conversion units with external battery packs and SNMP network management cards.",
        keyDeliverables: [
          "VA/Watt load calculation and desired backup runtime engineering",
          "Line-interactive desk UPS and online rackmount UPS supply",
          "Network management cards for automated shutdown and alerts",
          "Genuine replacement battery cartridge sourcing and installation",
        ],
        idealFor: [
          "Server rooms, telecom racks, and medical or lab equipment",
          "Desktop workstations in areas with frequent voltage sags",
          "Retail and billing terminals needing uninterrupted uptime",
        ],
      },
      {
        id: "hw-networking-equipment",
        slug: "networking-equipment",
        title: "Networking Equipment",
        shortDesc: "Enterprise firewalls, managed switches, routers, and Wi-Fi access points.",
        detailedOverview:
          "Procure authentic business networking hardware complete with required PoE budgets, SFP+ transceivers, rack brackets, and manufacturer support subscriptions.",
        keyDeliverables: [
          "Bill-of-materials validation ensuring compatible optics and cables",
          "Managed Layer 2/3 switches, multi-WAN routers, and NGFW appliances",
          "Enterprise Wi-Fi 6/6E ceiling access points and PoE injectors",
          "Hardware licensing, support subscriptions, and pre-staging",
        ],
        idealFor: [
          "Office network expansions and infrastructure refresh projects",
          "IT teams sourcing authentic vendor-backed gear without guesswork",
          "Multi-site rollouts needing standardized hardware models",
        ],
      },
      {
        id: "hw-storage",
        slug: "storage",
        title: "Storage",
        shortDesc: "Business NAS appliances, SAN arrays, enterprise HDDs, SSDs, and LTO media.",
        detailedOverview:
          "Acquire enterprise-grade NAS units, storage expansion shelves, RAID-certified SSD/SAS drives, and backup appliances engineered for continuous 24/7 read/write reliability.",
        keyDeliverables: [
          "NAS and SAN appliance sourcing sized for active and backup data",
          "Enterprise-rated SAS/SATA HDDs and high-endurance NVMe SSDs",
          "Compatible RAID drive caddies and hot-spare stock planning",
          "External rugged archival drives and LTO tape media supply",
        ],
        idealFor: [
          "Media, architecture, and engineering teams storing large datasets",
          "Server rooms expanding existing storage pool capacity",
          "Businesses deploying dedicated local backup appliances",
        ],
      },
      {
        id: "hw-accessories",
        slug: "accessories",
        title: "Accessories",
        shortDesc: "Commercial docks, adapters, racks, patch cords, and desk essentials.",
        detailedOverview:
          "Keep workstation rollouts and IT closets stocked with verified Thunderbolt/USB-C docking stations, laptop bags, surge strips, HDMI/DisplayPort cables, and rack accessories.",
        keyDeliverables: [
          "Manufacturer-matched USB-C and Thunderbolt docking stations",
          "Certified display adapters, high-speed cables, and surge protectors",
          "Patch cords, cable management trays, and rack shelves",
          "Bulk kit bundling matched to every new-hire laptop order",
        ],
        idealFor: [
          "HR and IT teams assembling complete new-hire starter kits",
          "Conference rooms needing dependable video and power cabling",
          "Offices eliminating cheap, failure-prone third-party adapters",
        ],
      },
    ],
  },
  {
    id: "it-equipment-rental",
    slug: "it-equipment-rental",
    categoryNumber: "08",
    title: "IT Equipment Rental",
    tagline: "Flexible short-term and long-term rental fleets for teams, projects, and events.",
    summary:
      "Scale your computing capacity instantly without heavy upfront capital expenditure. Rent tested, ready-to-work laptops, desktops, workstations, servers, and monitors with maintenance included.",
    iconName: "Laptop",
    subServices: [
      {
        id: "rnt-laptop-rental",
        slug: "laptop-rental",
        title: "Laptop Rental",
        shortDesc: "Pre-configured business laptops for onboarding, training, and project bursts.",
        detailedOverview:
          "Equip temporary staff, interns, training cohorts, and audit teams with clean, tested commercial laptops delivered with your choice of OS, office apps, and swap-out support included.",
        keyDeliverables: [
          "Uniform matched batches of commercial Core i5/i7/Ryzen laptops",
          "Pre-imaging or clean Windows/Linux setup ready out of the box",
          "Rapid replacement unit guarantee in case of hardware fault",
          "Flexible weekly, monthly, or multi-quarter rental terms",
        ],
        idealFor: [
          "Seasonal hiring spikes, consulting engagements, and interns",
          "Corporate training workshops, hackathons, and certification exams",
          "Teams awaiting delayed OEM hardware deliveries",
        ],
      },
      {
        id: "rnt-desktop-rental",
        slug: "desktop-rental",
        title: "Desktop Rental",
        shortDesc: "Cost-effective desktop bundles for temporary offices, BPOs, and projects.",
        detailedOverview:
          "Spin up complete desk stations quickly with matching business desktops, monitors, keyboards, and mice delivered and set up for short-term project floors, tax seasons, or call centers.",
        keyDeliverables: [
          "Matched CPU, monitor, and peripheral desktop bundles",
          "Tested RAM, SSD performance, and clean OS licensing",
          "On-site delivery, desk setup, and pickup at term end",
          "Included maintenance coverage throughout the rental period",
        ],
        idealFor: [
          "Pop-up project offices, BPO surges, and seasonal operations",
          "Auditors and compliance teams setting up temporary war rooms",
          "Growing firms conserving capital while scaling headcount",
        ],
      },
      {
        id: "rnt-workstation-rental",
        slug: "workstation-rental",
        title: "Workstation Rental",
        shortDesc: "High-RAM, GPU-accelerated workstations for CAD, 3D rendering, and AI sprints.",
        detailedOverview:
          "Access high-performance tower and mobile workstations equipped with multi-core processors, 64GB+ ECC/high-speed RAM, and professional GPUs for demanding short-term engineering or media projects.",
        keyDeliverables: [
          "High-core CPU and dedicated workstation GPU configurations",
          "Expanded memory and high-speed NVMe scratch storage",
          "Thermal burn-in testing prior to project dispatch",
          "Short-term project scaling without purchasing expensive towers",
        ],
        idealFor: [
          "Architecture, CAD, VFX, and video post-production studios",
          "Engineering firms running finite element or simulation bursts",
          "AI/ML prototyping sprints needing local GPU compute",
        ],
      },
      {
        id: "rnt-server-rental",
        slug: "server-rental",
        title: "Server Rental",
        shortDesc: "Enterprise servers on rent for migrations, DR testing, and peak workloads.",
        detailedOverview:
          "Bridge hardware refresh gaps, run isolated disaster recovery drills, or host temporary on-premise test environments with enterprise rack and tower servers configured to your spec.",
        keyDeliverables: [
          "Custom RAM, RAID storage, and dual-NIC server configurations",
          "Pre-configured hypervisor or Windows/Linux OS readiness",
          "Rack rails and out-of-band management access included",
          "Fast hardware swap support to protect project timelines",
        ],
        idealFor: [
          "IT teams executing server migrations needing swing hardware",
          "Software vendors hosting on-site demos or proof-of-concepts",
          "Companies awaiting custom-built server procurement lead times",
        ],
      },
      {
        id: "rnt-monitor-rental",
        slug: "monitor-rental",
        title: "Monitor Rental",
        shortDesc: "Crisp Full HD, QHD, and large-format monitors for events and temp desks.",
        detailedOverview:
          "Supplement existing laptops or equip temporary conference rooms, trade-show booths, and project desks with uniform, dead-pixel-checked monitors complete with required display cables.",
        keyDeliverables: [
          "22-inch to 32-inch IPS monitors in uniform matching batches",
          "HDMI, DisplayPort, and power cables packed with every screen",
          "Height-adjustable stands for ergonomic temporary workstations",
          "Safe protective crate delivery and end-of-event collection",
        ],
        idealFor: [
          "Exhibitions, trade shows, and corporate conference booths",
          "Dual-screen upgrades for temporary project teams",
          "Training classrooms and assessment centers",
        ],
      },
    ],
  },
  {
    id: "peripherals-and-accessories",
    slug: "peripherals-and-accessories",
    categoryNumber: "09",
    title: "Peripherals and Accessories",
    tagline: "Components, power adapters, input devices, and consumable IT supplies.",
    summary:
      "A dedicated catalog for replacement parts, workstation upgrades, ergonomic input peripherals, and specialized storage and barcode consumables is currently being finalized for direct ordering.",
    iconName: "Package",
    comingSoon: true,
    comingSoonNote: "Coming Soon",
    subServices: [
      {
        id: "per-ssd-ram",
        slug: "ssd-ram",
        title: "SSD/ RAM",
        shortDesc: "SATA/NVMe solid-state drives and DDR4/DDR5 memory modules for system upgrades.",
        detailedOverview:
          "Compatibility-verified SSD storage and RAM upgrade kits to boost boot speeds, multitasking headroom, and remaining service life across business desktops, laptops, and servers.",
        keyDeliverables: [
          "Part-number compatibility matching against existing devices",
          "Enterprise and commercial-grade NVMe/SATA SSD options",
          "ECC server memory and SO-DIMM/UDIMM desktop RAM kits",
          "Optional installation and OS drive cloning assistance",
        ],
        idealFor: [
          "IT teams upgrading sluggish 8GB systems to 16GB/32GB",
          "Organizations extending hardware refresh cycles cost-effectively",
        ],
        comingSoon: true,
      },
      {
        id: "per-monitors",
        slug: "monitors",
        title: "Monitors",
        shortDesc: "Replacement office displays and secondary desktop monitors.",
        detailedOverview:
          "Reliable everyday IPS and VA office monitors ready for quick replacement of damaged screens or equipping growing team desks with consistent visual clarity.",
        keyDeliverables: [
          "Standardized 22-inch, 24-inch, and 27-inch business panels",
          "Included HDMI/VGA/DisplayPort cabling",
          "Eye-care flicker-free and low-blue-light display options",
        ],
        idealFor: [
          "Quick spare-pool replenishment for busy offices",
          "Single and dual-monitor desk upgrades",
        ],
        comingSoon: true,
      },
      {
        id: "per-laptop-battery",
        slug: "laptop-battery",
        title: "Laptop Battery",
        shortDesc: "Genuine OEM replacement laptop batteries for major commercial brands.",
        detailedOverview:
          "Restore untethered mobility and eliminate swollen or degraded cells with authentic model-matched replacement batteries for Dell, HP, Lenovo, and Apple business laptops.",
        keyDeliverables: [
          "Exact serial/part-number verification before dispatch",
          "Fresh-stock OEM battery cells with safety protection",
          "Safe removal and eco-compliant disposal guidance for old batteries",
        ],
        idealFor: [
          "Hybrid staff experiencing rapid battery drain on 2-to-4 year laptops",
          "IT teams maintaining healthy spare parts for aging fleets",
        ],
        comingSoon: true,
      },
      {
        id: "per-power-adaptors",
        slug: "power-adaptors",
        title: "Power Adaptors",
        shortDesc: "Authentic USB-C and barrel-pin laptop chargers and monitor power bricks.",
        detailedOverview:
          "Keep spare OEM power adapters on hand for travel kits, hot desks, and rapid replacement of frayed or misplaced chargers without risking motherboard damage from counterfeits.",
        keyDeliverables: [
          "45W, 65W, 90W, 130W+ OEM USB-C PD and barrel chargers",
          "Verified voltage and wattage matching for laptops and docks",
          "Regional grounded power cords included",
        ],
        idealFor: [
          "Offices maintaining spare chargers at reception and hot desks",
          "Frequent travelers keeping a dedicated travel adapter",
        ],
        comingSoon: true,
      },
      {
        id: "per-lcd-screens",
        slug: "lcd-screens",
        title: "LCD Screens",
        shortDesc: "Replacement laptop display panels for cracked, flickering, or dim screens.",
        detailedOverview:
          "Model-specific matte, glossy, and touch replacement LCD/IPS panels for business laptops, ensuring exact connector pin counts, resolution, and mounting bracket fit.",
        keyDeliverables: [
          "Display panel part verification via service tag or panel code",
          "Dead-pixel-inspected FHD, IPS, and touch panel replacements",
          "Optional technician installation and hinge bezel alignment",
        ],
        idealFor: [
          "Recovering accidentally cracked or pressure-damaged laptop screens",
          "Extending usability of otherwise healthy corporate laptops",
        ],
        comingSoon: true,
      },
      {
        id: "per-keyboard-and-mice",
        slug: "keyboard-and-mice",
        title: "Key Board & Mice",
        shortDesc: "Durable wired and wireless keyboard-mouse combos for everyday office use.",
        detailedOverview:
          "Ergonomic, spill-resistant wired and wireless keyboards and precision optical mice designed for comfortable all-day office typing and crisp desk aesthetics.",
        keyDeliverables: [
          "Commercial wired USB and encrypted wireless desktop combos",
          "Spill-resistant full-size and compact keyboard layouts",
          "Bulk replenishment packs for onboarding and quick swaps",
        ],
        idealFor: [
          "Standardizing clean input peripherals across all office desks",
          "Replacing worn keys and unresponsive mice quickly",
        ],
        comingSoon: true,
      },
      {
        id: "per-headsets-etc",
        slug: "headsets-etc",
        title: "Headsets etc.",
        shortDesc: "Noise-canceling USB headsets, webcams, and speakerphones for clear calls.",
        detailedOverview:
          "Equip support desks, sales callers, and hybrid meeting participants with comfortable noise-canceling USB/Bluetooth headsets, HD webcams, and portable conference speakerphones.",
        keyDeliverables: [
          "Acoustic noise-canceling boom-mic headsets certified for Teams/Zoom",
          "1080p autofocus webcams and USB desk speakerphones",
          "Replacement ear cushions and inline mute controls",
        ],
        idealFor: [
          "Customer support, inside sales, and remote call teams",
          "Open offices needing clear voice pickup without background chatter",
        ],
        comingSoon: true,
      },
      {
        id: "per-tape-cartridges",
        slug: "tape-cartridges",
        title: "Tape Cartridges",
        shortDesc: "LTO Ultrium data and cleaning cartridges with custom barcode labels.",
        detailedOverview:
          "Stock reliable LTO-6, LTO-7, LTO-8, and LTO-9 data cartridges, universal cleaning tapes, and protective transport cases for uninterrupted enterprise backup rotations.",
        keyDeliverables: [
          "Genuine LTO Ultrium media and universal cleaning cartridges",
          "Pre-applied sequential barcode labels for tape libraries",
          "Anti-static protective storage cases for offsite vaulting",
        ],
        idealFor: [
          "Data centers and server rooms running LTO tape backup schedules",
          "Organizations maintaining multi-year offline archive vaults",
        ],
        comingSoon: true,
      },
      {
        id: "per-barcode-labels-etc",
        slug: "barcode-labels-etc",
        title: "Barcode Labels etc.",
        shortDesc: "Thermal labels, wax/resin ribbons, and asset tags for printing workflows.",
        detailedOverview:
          "Consistent supply of direct thermal and thermal-transfer barcode labels, printer ribbons, and tamper-evident IT asset tags sized for warehouse, retail, and IT inventory printers.",
        keyDeliverables: [
          "Custom-sized paper, synthetic, and tamper-evident asset labels",
          "Matched wax, wax-resin, and resin thermal transfer ribbons",
          "Consistent core sizes compatible with Zebra, TSC, and Honeywell printers",
        ],
        idealFor: [
          "Warehouses, logistics hubs, labs, and retail inventory desks",
          "IT teams applying permanent serialized asset tags to equipment",
        ],
        comingSoon: true,
      },
    ],
  },
  {
    id: "printer-solution",
    slug: "printer-solution",
    categoryNumber: "10",
    title: "Printer Solution",
    tagline: "Dependable office print fleets, shared queues, AMC maintenance, and consumables.",
    summary:
      "Remove daily printing friction across your office with structured printer deployment, centralized shared print queues, preventive AMC servicing, and prompt consumable and jam support.",
    iconName: "Printer",
    subServices: [
      {
        id: "prt-office-enterprise-printer-setup",
        slug: "office-enterprise-printer-setup",
        title: "Office & Enterprise Printer Setup",
        shortDesc: "Installation and calibration of laser, multifunction, and thermal printers.",
        detailedOverview:
          "Unbox, assemble, network, and test departmental laser printers, high-speed MFPs, and warehouse thermal printers so every unit delivers crisp output from day one.",
        keyDeliverables: [
          "Physical assembly, tray configuration, and firmware baseline updates",
          "Duplex, paper size, and default eco-print policy configuration",
          "Scanner profile setup (scan-to-SMB folder, scan-to-email, USB)",
          "Admin password hardening and energy-saving sleep schedules",
        ],
        idealFor: [
          "New office rollouts and departmental MFP upgrades",
          "Warehouses commissioning barcode and shipping label printers",
          "Administrative teams needing reliable scan and copy workflows",
        ],
      },
      {
        id: "prt-network-shared-print-configuration",
        slug: "network-shared-print-configuration",
        title: "Network & Shared Print Configuration",
        shortDesc: "Centralized print servers, static IP mapping, and Group Policy deployment.",
        detailedOverview:
          "Eliminate manual USB cable swapping and disappearing IP ports by deploying static IP reservations, Windows Print Server queues, and automatic GPO or MDM printer mapping across all user PCs.",
        keyDeliverables: [
          "DHCP IP reservations and dedicated print VLAN placement",
          "Windows Print Server setup with signed universal/model drivers",
          "Departmental Group Policy auto-mapping by user or workstation OU",
          "Secure PIN-release or department-code tracking setup where supported",
        ],
        idealFor: [
          "Multi-user offices sharing floor-level multifunction devices",
          "IT teams tired of manually installing printer drivers on every PC",
          "Organizations enforcing print accountability and clean queues",
        ],
      },
      {
        id: "prt-printer-maintenance-amc",
        slug: "printer-maintenance-amc",
        title: "Printer Maintenance & AMC",
        shortDesc: "Scheduled preventive cleaning, roller upkeep, and Annual Maintenance Contracts.",
        detailedOverview:
          "Prevent costly paper jams, fuser failures, and print streaks with scheduled preventive maintenance visits, internal dust cleaning, roller conditioning, and rapid break-fix SLA coverage.",
        keyDeliverables: [
          "Quarterly preventive cleaning of rollers, pickup pads, and optics",
          "Wear-part inspection for fuser units, transfer belts, and drums",
          "Priority on-site break-fix response for jammed or offline units",
          "Per-device service history logs and replacement cost advisory",
        ],
        idealFor: [
          "High-print-volume offices, schools, clinics, and logistics desks",
          "Businesses seeking predictable annual print fleet upkeep",
          "Teams looking to avoid emergency downtime during month-end billing",
        ],
      },
      {
        id: "prt-toner-consumables-troubleshooting",
        slug: "toner-consumables-troubleshooting",
        title: "Toner, Consumables & Troubleshooting",
        shortDesc: "Genuine toner/drum supply planning and fast print-quality fault resolution.",
        detailedOverview:
          "Keep critical printers stocked with genuine cartridges and imaging drums while resolving ghosting, smudging, spooler hangs, and driver crashes promptly.",
        keyDeliverables: [
          "Authentic OEM toner, ink tank, drum, and maintenance kit sourcing",
          "Minimum buffer stock tracking so offices never run dry mid-week",
          "Diagnosis of streaks, skewing, error codes, and stuck print jobs",
          "Driver conflict cleanup after Windows or macOS updates",
        ],
        idealFor: [
          "Offices tired of poor print quality from inconsistent refills",
          "Teams wanting proactive consumable replenishment",
          "Environments needing quick fixes for stubborn print queue errors",
        ],
      },
    ],
  },
  {
    id: "web-design-and-development",
    slug: "web-design-and-development",
    categoryNumber: "11",
    title: "Web & App Services",
    tagline: "Custom websites, online shopping platforms, web applications, and mobile app experiences.",
    summary:
      "Establish an authoritative digital presence with fast, responsive corporate websites, full-featured Online Shopping and E-Commerce storefronts, custom web applications and portals, and cross-platform mobile and progressive web apps backed by clean UI/UX design and reliable post-launch care.",
    iconName: "Globe",
    subServices: [
      {
        id: "web-business-corporate-websites",
        slug: "business-corporate-websites",
        title: "Business & Corporate Websites",
        shortDesc: "Credible, fast-loading company websites structured to win client trust.",
        detailedOverview:
          "Present your brand, services, case studies, and leadership clearly with modern corporate web architecture built on semantic HTML, strong Core Web Vitals, and effortless content updates.",
        keyDeliverables: [
          "Custom brand-aligned visual design and clean information architecture",
          "Mobile-first responsive layout across desktop, tablet, and phone",
          "Technical SEO foundations, schema metadata, and fast page loads",
          "Lead capture forms, inquiry routing, and analytics integration",
        ],
        idealFor: [
          "B2B service firms, manufacturers, and growing enterprises",
          "Companies replacing outdated brochure sites with modern platforms",
          "Brands expanding into new regional or international markets",
        ],
      },
      {
        id: "web-online-shopping-ecommerce-platforms",
        slug: "online-shopping-ecommerce-platforms",
        title: "Online Shopping & E-Commerce Platforms",
        shortDesc: "Complete online stores with product catalogs, carts, and secure checkout.",
        detailedOverview:
          "Launch a reliable online shopping experience where customers browse searchable product catalogs, select variants, manage carts, and pay smoothly through integrated payment gateways and order workflows.",
        keyDeliverables: [
          "Structured category, variant, inventory, and pricing catalog setup",
          "Friction-free cart, guest/account checkout, and coupon workflows",
          "Payment gateway, shipping rate, and tax calculation integration",
          "Order notification emails, admin dashboard, and mobile store UX",
        ],
        idealFor: [
          "Retailers and D2C brands launching or scaling online shopping",
          "Wholesalers adding B2B online catalog and order portals",
          "Businesses converting offline product lines into digital revenue",
        ],
      },
      {
        id: "web-responsive-ui-ux-design",
        slug: "responsive-ui-ux-design",
        title: "Responsive UI/UX Design",
        shortDesc: "Intuitive, accessible interface systems crafted for clarity on every screen.",
        detailedOverview:
          "Design clear user journeys, scannable typography, high-contrast color systems, and consistent component libraries so visitors navigate effortlessly on both wide monitors and mobile screens.",
        keyDeliverables: [
          "User journey mapping, wireframes, and interactive UI prototypes",
          "Consistent design tokens, typography hierarchy, and reusable cards",
          "WCAG-conscious color contrast and keyboard-accessible navigation",
          "Touch-friendly mobile menus and responsive layout breakpoints",
        ],
        idealFor: [
          "Businesses redesigning cluttered or confusing digital interfaces",
          "Teams building custom web portals and customer dashboards",
          "Brands unifying inconsistent visual styling across pages",
        ],
      },
      {
        id: "web-landing-pages-conversion-funnels",
        slug: "landing-pages-conversion-funnels",
        title: "Landing Pages & Conversion Funnels",
        shortDesc: "Focused campaign and service pages engineered to turn visitors into leads.",
        detailedOverview:
          "Support ad campaigns, product launches, and service promotions with dedicated, distraction-free landing pages featuring clear value propositions, social proof, and frictionless inquiry forms.",
        keyDeliverables: [
          "Conversion-structured hero, proof, FAQ, and CTA section flow",
          "Lightweight, sub-second page performance for paid traffic ROI",
          "CRM/email webhook integration and conversion event tracking",
          "Clean A/B headline and form placement readiness",
        ],
        idealFor: [
          "Marketing teams running Google, LinkedIn, or social campaigns",
          "Businesses launching a flagship service or seasonal offer",
          "Companies improving low conversion rates on existing traffic",
        ],
      },
      {
        id: "web-website-maintenance-redesign",
        slug: "website-maintenance-redesign",
        title: "Website Maintenance & Redesign",
        shortDesc: "Ongoing updates, security care, speed optimization, and full modernizations.",
        detailedOverview:
          "Keep your live site secure, fast, and current with regular content updates, backup care, and performance tuning, or modernize legacy websites without losing hard-earned search rankings.",
        keyDeliverables: [
          "Full UI refresh, mobile overhaul, and URL redirect preservation",
          "Routine CMS/framework updates, uptime checks, and offsite backups",
          "Image compression, Core Web Vitals tuning, and broken-link fixes",
          "Fast turnaround for new service pages, banners, and copy updates",
        ],
        idealFor: [
          "Organizations with slow, non-responsive, or outdated websites",
          "Teams without an in-house web developer for routine changes",
          "Businesses wanting reliable post-launch technical stewardship",
        ],
      },
      {
        id: "web-custom-web-applications",
        slug: "custom-web-applications",
        title: "Custom Web Applications",
        shortDesc: "Tailored client portals, operational dashboards, booking workflows, and API integrations.",
        detailedOverview:
          "Build purpose-built web applications around your internal workflows and customer journeys, from role-based portals and interactive analytics dashboards to automated booking systems and third-party API integrations.",
        keyDeliverables: [
          "Role-based customer, partner, and internal staff portals",
          "Interactive operational dashboards and real-time reporting views",
          "Custom booking, ticketing, approval, and workflow automation apps",
          "REST and GraphQL API integrations with ERP, CRM, and payment systems",
        ],
        idealFor: [
          "Businesses replacing manual spreadsheets with dedicated web tools",
          "Service companies offering self-service portals to clients",
          "Operations teams connecting multiple SaaS and database platforms",
        ],
      },
      {
        id: "web-mobile-progressive-web-apps",
        slug: "mobile-progressive-web-apps",
        title: "Mobile & Progressive Web Apps",
        shortDesc: "Cross-platform responsive apps, offline-ready PWAs, and mobile-first app UI/UX.",
        detailedOverview:
          "Deliver app-like speed and convenience across iOS, Android, and desktop browsers with cross-platform mobile applications and installable Progressive Web Apps (PWAs) engineered for offline resilience, push alerts, and intuitive touch UI/UX.",
        keyDeliverables: [
          "Cross-platform mobile app development and responsive app shells",
          "Installable Progressive Web Apps (PWAs) with service-worker caching",
          "Offline-ready data synchronization and mobile push notifications",
          "Thumb-friendly app UI/UX design, navigation gestures, and store readiness",
        ],
        idealFor: [
          "Businesses launching customer-facing booking, loyalty, or shopping apps",
          "Field teams needing reliable mobile access in low-connectivity areas",
          "Brands seeking cross-platform mobile reach without duplicated codebases",
        ],
      },
    ],
  },
  {
    id: "business-consulting",
    slug: "business-consulting",
    categoryNumber: "12",
    title: "Business Consulting",
    tagline: "Analyzing operational challenges and executing practical technology development plans.",
    summary:
      "Consultancy for us is the practice of helping organizations improve their performance through the analysis of existing problems and executing development plans.",
    iconName: "Briefcase",
    subServices: [
      {
        id: "con-it-performance-analysis",
        slug: "it-performance-analysis",
        title: "IT Performance Analysis",
        shortDesc: "Objective assessment of infrastructure speed, uptime, spend, and bottlenecks.",
        detailedOverview:
          "Evaluate how effectively your current IT systems, vendors, cloud subscriptions, and support workflows serve day-to-day business goals, uncovering hidden latency, duplicated costs, and operational drag.",
        keyDeliverables: [
          "End-to-end audit of infrastructure reliability, tickets, and SLAs",
          "Cloud, SaaS, and telecom spend efficiency review",
          "Technology capability gap assessment against business targets",
          "Clear executive benchmark report with measurable KPIs",
        ],
        idealFor: [
          "Leadership teams questioning whether IT spend delivers real value",
          "Growing organizations experiencing recurring operational slowdowns",
          "Companies preparing for annual technology budgeting",
        ],
      },
      {
        id: "con-existing-problem-diagnosis",
        slug: "existing-problem-diagnosis",
        title: "Existing Problem Diagnosis",
        shortDesc: "Structured root-cause investigation of chronic workflow and system failures.",
        detailedOverview:
          "Move past temporary workarounds by dissecting persistent technical, process, or vendor issues across departments, tracing symptoms back to architectural, configuration, or ownership root causes.",
        keyDeliverables: [
          "Stakeholder interviews across operations, finance, and IT users",
          "Root-cause mapping of recurring outages, slow apps, and data silos",
          "Risk and operational impact scoring for each identified issue",
          "Pragmatic, sequenced corrective action recommendations",
        ],
        idealFor: [
          "Businesses frustrated by recurring IT problems nobody permanently fixes",
          "Teams inheriting poorly documented legacy environments",
          "Organizations resolving post-merger system friction",
        ],
      },
      {
        id: "con-strategic-development-plans",
        slug: "strategic-development-plans",
        title: "Strategic Development Plans",
        shortDesc: "Phased 6-to-24 month IT roadmaps aligned to budget and business milestones.",
        detailedOverview:
          "Translate business expansion targets into concrete, realistic technology development plans covering infrastructure upgrades, cloud adoption, cybersecurity maturity, and staffing priorities.",
        keyDeliverables: [
          "Phased technology roadmap sequenced by urgency and ROI",
          "CAPEX/OPEX budget forecasts and hardware refresh timelines",
          "Vendor selection criteria and objective proposal evaluations",
          "Milestone governance checkpoints for executive leadership",
        ],
        idealFor: [
          "Companies planning new branches, headcount growth, or digitization",
          "Executive teams needing clear IT investment clarity without jargon",
          "Organizations transitioning from reactive fixes to planned growth",
        ],
      },
      {
        id: "con-infrastructure-growth-advisory",
        slug: "infrastructure-growth-advisory",
        title: "Infrastructure & Growth Advisory",
        shortDesc: "Architecture guidance ensuring networks, cloud, and tools scale smoothly.",
        detailedOverview:
          "Make confident build-versus-buy and on-premise-versus-cloud decisions with experienced advisory that prevents costly over-provisioning, vendor lock-in, and scaling bottlenecks.",
        keyDeliverables: [
          "On-premise, hybrid, and cloud workload placement advisory",
          "Scalability architecture reviews ahead of major business launches",
          "Business continuity, disaster recovery, and resilience planning",
          "Independent technical representation during major vendor negotiations",
        ],
        idealFor: [
          "Mid-sized enterprises scaling from single-office to multi-site ops",
          "Founders and COOs seeking fractional CTO/IT Director perspective",
          "Teams evaluating major ERP, cloud, or network investments",
        ],
      },
      {
        id: "con-process-execution-optimization",
        slug: "process-execution-optimization",
        title: "Process Execution & Optimization",
        shortDesc: "Hands-on execution support turning development plans into daily results.",
        detailedOverview:
          "Bridge the gap between strategy slides and real operational change by guiding implementation teams, standardizing IT SOPs, streamlining onboarding workflows, and measuring post-rollout outcomes.",
        keyDeliverables: [
          "Hands-on project oversight through vendor and team execution",
          "Standard Operating Procedures (SOPs) for IT support and onboarding",
          "Workflow automation and tool consolidation to cut manual steps",
          "Post-implementation review validating performance gains",
        ],
        idealFor: [
          "Organizations whose past IT plans stalled after initial design",
          "Operations teams eliminating manual handoffs and shadow IT",
          "Businesses embedding measurable performance improvements",
        ],
      },
    ],
  },
];

export function getServiceCategoryBySlug(slug: string): ServiceCategory | undefined {
  return servicesCatalog.find((category) => category.slug === slug);
}
