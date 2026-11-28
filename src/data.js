// All page content lives here. Edit this file and the UI updates.
export const profile = {
  name: ['Abinash', 'Phaju'],
  handle: 'abinash',
  role: '// DevOps and infrastructure engineer',
  lede: 'I came to DevOps from ISP network operations, so I care about uptime. Now I build the CI/CD pipelines, containers and servers that get software shipped and keep it running.',
  location: 'Bhaktapur, Nepal',
  status: 'open to remote roles',
  email: 'Faazuavi16@gmail.com',
  github: 'https://github.com/Newamiracle',
  linkedin: 'https://www.linkedin.com/in/abinash-phaju16newa',
  photo: { src: 'portfolio.jpg', alt: 'Abinash Phaju standing in front of the Boudhanath Stupa, surrounded by the logos of tools he works with: AWS, Jenkins, Kubernetes, Docker, Nginx, Ansible, Cisco and MikroTik.' },
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
]

export const about = {
  paragraphs: [
    'I have more than six years in IT. I started on ISP networks, fixing escalated faults and running OLT platforms, then moved into web hosting and cloud deployments.',
    'At Trikon Innovation I built CI/CD pipelines with GitHub Actions and Jenkins, ran Docker environments on Linux, and supported AWS infrastructure. I want to take on bigger cloud and automation work with a remote team.',
  ],
  facts: [
    ['open to', 'DevOps, cloud and infrastructure roles'],
    ['location', 'Bhaktapur, Nepal. Remote or hybrid.'],
    ['trained', 'DevOps course, Deerwalk Training Center'],
    ['languages', 'Nepali, English, Newari'],
  ],
}

export const stack = [
  { title: 'cloud', items: ['AWS', 'EC2', 'S3', 'VPC'] },
  { title: 'containers', items: ['Docker', 'Docker Compose', 'Kubernetes'] },
  { title: 'ci/cd', items: ['GitHub Actions', 'Jenkins'] },
  { title: 'automation', items: ['Ansible', 'Bash'] },
  { title: 'linux and systems', items: ['Linux', 'SSH', 'VMware', 'VirtualBox'] },
  { title: 'networking', items: ['TCP/IP', 'VLAN', 'VPN', 'MikroTik', 'Cisco', 'GPON', 'Wireshark'] },
  { title: 'web and apis', items: ['Nginx', 'Postman', 'WordPress', 'HTML', 'CSS', 'JavaScript'] },
]

export const projects = [
  {
    cmd: '$ docker compose up -d',
    title: 'MERN stack app',
    text: 'A MongoDB, Express, React and Node.js app run with Docker Compose, deployed to Kubernetes and AWS EC2. I tested the API in Postman with GET, POST, PUT and DELETE requests.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'Docker', 'Kubernetes', 'Postman'],
  },
  {
    cmd: '$ curl localhost',
    title: 'Nginx web hosting',
    text: 'Set up an Nginx web server and served a test page that says "Hello from Nginx".',
    tags: ['Nginx', 'Linux'],
  },
  {
    cmd: '$ git push origin main',
    title: 'This portfolio',
    text: 'Built with React and Vite. A GitHub Actions workflow publishes it to GitHub Pages on every push to main.',
    tags: ['React', 'Vite', 'GitHub Actions', 'GitHub Pages'],
  },
  {
    cmd: '$ ansible-playbook -i hosts site.yml',
    title: 'DevOps class work',
    text: 'Exercises from my 60-hour DevOps course, including Ansible inventories and playbooks.',
    tags: ['Ansible', 'YAML', 'Linux'],
    link: { href: 'https://github.com/Newamiracle/devopClass', label: 'See the repository' },
  },
]

export const experience = [
  {
    when: 'Feb 2025 to Aug 2026',
    title: 'DevOps Associate',
    where: 'Trikon Innovation, Nepal',
    points: [
      'Built and maintained CI/CD pipelines in GitHub Actions and Jenkins that run builds, tests and deployments automatically.',
      'Packaged applications with Docker and Docker Compose and managed the containerized environments.',
      'Administered Linux servers and automated routine tasks with Bash and Ansible.',
      'Supported AWS infrastructure (EC2, S3, VPC) and applied Infrastructure as Code practices.',
      'Monitored application and infrastructure performance to keep services available.',
    ],
  },
  {
    when: 'Jan 2024 to Dec 2024',
    title: 'WordPress Developer',
    where: 'Smartsites Nepal, Baneshwor, Kathmandu',
    points: [
      'Handled hosting and deployment for client sites on AWS, GoDaddy and T35 Hosting, including DNS and server configuration.',
      'Built WordPress sites with Elementor and Divi, and Shopify and Wix storefronts.',
      'Improved on-page SEO and site performance.',
    ],
  },
  {
    when: 'Jul 2022 to Feb 2023',
    title: 'L2 Field Coordinator',
    where: 'Vianet Communication Ltd., Jawalakhel, Lalitpur',
    points: [
      'Led the fix for escalated network faults: slow or no internet, VPN issues, IPTV buffering and VLAN mismatches.',
      'Operated OLT platforms (Nokia, Raisecom, ZTE), including ONT/ONU registration and VLAN provisioning.',
      'Coordinated field teams on ONU, ONT, router and access point installations.',
      'Wrote technical documentation and escalation reports that helped improve SLA compliance.',
    ],
  },
  {
    when: 'Jul 2019 to Jul 2022',
    title: 'L1 Field Support Executive',
    where: 'Vianet Communication Ltd., Bhaktapur',
    points: [
      'Gave first-line support to home and SoHo customers by phone, remote desktop and on-site visits.',
      'Configured and troubleshot routers from Mikrotik, TP-Link, Cisco, D-Link, ASUS and others.',
      'Used Wireshark and Glasswire to trace network problems.',
    ],
  },
]

export const education = [
  { when: 'Dec 2022 to Feb 2023', title: 'DevOps course, 60 hours', text: 'Deerwalk Training Center. Certificate ID DTC-20230222-011.' },
  { when: '2020', title: 'Bachelor of Computer Applications', text: 'College of Information Technology and Engineering, Purbanchal University, Biratnagar.' },
  { when: '2015', title: '+2 in Computer Science', text: 'Khwopa College, Dekocha, Bhaktapur.' },
]
