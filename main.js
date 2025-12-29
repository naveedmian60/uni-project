const navItem = document.querySelector('.nav_item');
const openNavBtn = document.querySelector('#open_nav-btn');
const closeNavBtn = document.querySelector('#close_nav-btn');

// open nav
const openNav = () => {
  navItem.style.display = 'flex';
  openNavBtn.style.display = 'none';
  closeNavBtn.style.display = 'inline-block';
};

// close nav
const closeNav = () => {
  navItem.style.display = 'none';
  openNavBtn.style.display = 'inline-block';
  closeNavBtn.style.display = 'none';
};

// events
openNavBtn.addEventListener('click', openNav);
closeNavBtn.addEventListener('click', closeNav);




    const sidebar = document.querySelector(".dashboard aside");
    const showSidebarBtn = document.querySelector("#show_sidebar-btn");
    const hideSidebarBtn = document.querySelector("#hide_sidebar-btn");

    const showSidebar = () =>{
      sidebar.style.left = '0';
      showSidebarBtn.style.display = 'none';
      hideSidebarBtn.style.display = 'inline-block';
    }
    const hideSidebar = () => {
  sidebar.style.left = '-100%';
  hideSidebarBtn.style.display = 'none';
  showSidebarBtn.style.display = 'inline-block';
}

hideSidebarBtn.addEventListener("click", hideSidebar);
showSidebarBtn.addEventListener("click",showSidebar);