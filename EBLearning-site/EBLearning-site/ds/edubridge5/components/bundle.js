/* @ds-bundle: {"format":4,"namespace":"EduBridge","components":[{"name":"Screen"},{"name":"Icon"},{"name":"Button"},{"name":"TextInput"},{"name":"OtpInput"},{"name":"Checkbox"},{"name":"Radio"},{"name":"Card"},{"name":"CourseCard"},{"name":"ProgressBar"},{"name":"AppNav"},{"name":"Sheet"},{"name":"Toast"},{"name":"EmptyState"},{"name":"Riya"},{"name":"LessonHeader"},{"name":"HintCard"},{"name":"Tabs"},{"name":"Switch"},{"name":"Badge"},{"name":"StatCard"},{"name":"TopBar"},{"name":"BridgeBand"},{"name":"GlassFrame"},{"name":"GlassIcon"},{"name":"CourseBanner"},{"name":"HeroCard"},{"name":"RiyaGuide"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;
  var useState = React.useState, useRef = React.useRef;

  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) if (arguments[i]) out.push(arguments[i]);
    return out.join(' ');
  }

  /* Lucide icon paths (ISC licence), 24px grid, 2px stroke */
  var ICONS = {"home":[["path",{"d":"M17 21H7C5.89543 21 5 20.1046 5 19V10L12 3L19 10V19C19 20.1046 18.1046 21 17 21Z","className":"eb-icon-tint"}],["path",{"d":"M20 10C20 9.44772 19.5523 9 19 9C18.4477 9 18 9.44772 18 10H20ZM6 10C6 9.44772 5.55228 9 5 9C4.44772 9 4 9.44772 4 10H6ZM20.2929 12.7071C20.6834 13.0976 21.3166 13.0976 21.7071 12.7071C22.0976 12.3166 22.0976 11.6834 21.7071 11.2929L20.2929 12.7071ZM12 3L12.7071 2.29289C12.3166 1.90237 11.6834 1.90237 11.2929 2.29289L12 3ZM2.29289 11.2929C1.90237 11.6834 1.90237 12.3166 2.29289 12.7071C2.68342 13.0976 3.31658 13.0976 3.70711 12.7071L2.29289 11.2929ZM7 22H17V20H7V22ZM20 19V10H18V19H20ZM6 19V10H4V19H6ZM21.7071 11.2929L12.7071 2.29289L11.2929 3.70711L20.2929 12.7071L21.7071 11.2929ZM11.2929 2.29289L2.29289 11.2929L3.70711 12.7071L12.7071 3.70711L11.2929 2.29289ZM17 22C18.6569 22 20 20.6569 20 19H18C18 19.5523 17.5523 20 17 20V22ZM7 20C6.44772 20 6 19.5523 6 19H4C4 20.6569 5.34315 22 7 22V20Z","fill":"currentColor"}]],"journey":[["path",{"fillRule":"evenodd","clipRule":"evenodd","d":"M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21ZM15 9L11.3074 9.73851C10.5157 9.89686 9.89686 10.5157 9.73851 11.3074L9 15L12.6926 14.2615C13.4843 14.1031 14.1031 13.4843 14.2615 12.6926L15 9Z","className":"eb-icon-tint"}],["circle",{"cx":12.0,"cy":12.0,"r":9.0,"stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}],["path",{"d":"M11.3074 9.73851L15 9L14.2615 12.6926C14.1031 13.4843 13.4843 14.1031 12.6926 14.2615L9 15L9.73851 11.3074C9.89686 10.5157 10.5157 9.89686 11.3074 9.73851Z","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}]],"riya":[["path",{"d":"M12 21C16.9706 21 21 16.9705 21 12C21 7.02941 16.9706 2.99997 12 2.99997C7.02944 2.99997 3 7.02941 3 12C3 13.4876 3.36093 14.8909 4 16.1272L3 21L7.8728 20C9.10904 20.639 10.5124 21 12 21Z","className":"eb-icon-tint"}],["path",{"d":"M12 21C16.9706 21 21 16.9705 21 12C21 7.02941 16.9706 2.99997 12 2.99997C7.02944 2.99997 3 7.02941 3 12C3 13.4876 3.36093 14.8909 4 16.1272L3 21L7.8728 20C9.10904 20.639 10.5124 21 12 21Z","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}],["rect",{"x":12.0,"y":12.0,"width":0.01,"height":0.01,"stroke":"currentColor","strokeWidth":2.0,"strokeLinejoin":"round"}],["rect",{"x":7.5,"y":12.0,"width":0.01,"height":0.01,"stroke":"currentColor","strokeWidth":2.0,"strokeLinejoin":"round"}],["rect",{"x":16.5,"y":12.0,"width":0.01,"height":0.01,"stroke":"currentColor","strokeWidth":2.0,"strokeLinejoin":"round"}]],"profile":[["path",{"d":"M3.99988 18C3.99988 15.7908 5.79074 14 7.99988 14H15.9999C18.209 14 19.9999 15.7908 19.9999 18C19.9999 19.1045 19.1044 20 17.9999 20H5.99988C4.89531 20 3.99988 19.1045 3.99988 18Z","className":"eb-icon-tint"}],["path",{"d":"M4 18C4 15.7908 5.79086 14 8 14H16C18.2091 14 20 15.7908 20 18V18C20 19.1045 19.1046 20 18 20H6C4.89543 20 4 19.1045 4 18V18Z","stroke":"currentColor","strokeWidth":1.2,"strokeLinejoin":"round"}],["circle",{"cx":11.9999,"cy":6.99997,"r":3.0,"stroke":"currentColor","strokeWidth":1.2}]],"checkCircle":[["circle",{"cx":12,"cy":12,"r":9,"className":"eb-icon-tint"}],["circle",{"cx":12,"cy":12,"r":9,"stroke":"currentColor","strokeWidth":1.2,"fill":"none"}],["path",{"d":"M8.5 12.2L10.9 14.6L15.5 9.8","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round","fill":"none"}]],"help":[["circle",{"cx":12,"cy":12,"r":9,"className":"eb-icon-tint"}],["circle",{"cx":12,"cy":12,"r":9,"stroke":"currentColor","strokeWidth":1.2,"fill":"none"}],["path",{"d":"M9.6 9.6C9.6 8.3 10.7 7.4 12 7.4C13.3 7.4 14.4 8.3 14.4 9.6C14.4 10.7 13.6 11.2 12.8 11.7C12.3 12 12 12.4 12 13V13.6","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","fill":"none"}],["circle",{"cx":12,"cy":16.6,"r":0.8,"fill":"currentColor"}]],"logout":[["path",{"d":"M4 6C4 4.9 4.9 4 6 4H12V20H6C4.9 20 4 19.1 4 18V6Z","className":"eb-icon-tint"}],["path",{"d":"M12 4H6C4.9 4 4 4.9 4 6V18C4 19.1 4.9 20 6 20H12","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round","fill":"none"}],["path",{"d":"M10 12H20M16.5 8.5L20 12L16.5 15.5","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round","fill":"none"}]],"check":[["path",{"d":"M20 7.00024L10 17.0002L5 12.0002","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}]],"close":[["path",{"d":"M7 7L17 17M7 17L17 7","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}]],"chevronRight":[["path",{"d":"M10 17L15 12L10 7","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}]],"arrowRight":[["path",{"d":"M12 19L19 12L12 5M19 12L5 12","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}]],"info":[["circle",{"cx":12.0,"cy":11.9999,"r":9.0,"className":"eb-icon-tint"}],["circle",{"cx":12.0,"cy":11.9999,"r":9.0,"stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}],["rect",{"x":12.0,"y":8.0,"width":0.01,"height":0.01,"stroke":"currentColor","strokeWidth":2.0,"strokeLinejoin":"round"}],["path",{"d":"M12 12V16","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}]],"clock":[["circle",{"cx":12.0,"cy":12.0,"r":9.0,"className":"eb-icon-tint"}],["circle",{"cx":12.0,"cy":12.0,"r":9.0,"stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}],["path",{"d":"M11 8V13H16","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}]],"mic":[["rect",{"x":9.0,"y":3.0,"width":6.0,"height":11.0,"rx":3.0,"className":"eb-icon-tint"}],["rect",{"x":9.0,"y":3.0,"width":6.0,"height":11.0,"rx":3.0,"stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}],["path",{"d":"M19 11C19 14.866 15.866 18 12 18C8.13401 18 5 14.866 5 11","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}],["path",{"d":"M12 18V21","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}]],"book":[["path",{"d":"M3 17V5H10L12 7H21V17C21 18.1046 20.1046 19 19 19H5C3.89543 19 3 18.1046 3 17Z","className":"eb-icon-tint"}],["path",{"d":"M3.00012 17V5H10.0001L12.0001 7H21.0001V17C21.0001 18.1046 20.1047 19 19.0001 19H5.00012C3.89555 19 3.00012 18.1046 3.00012 17Z","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}],["path",{"d":"M7 11H9","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}],["path",{"d":"M7 15H9","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}],["rect",{"x":13.0,"y":11.0,"width":4.0,"height":4.0,"stroke":"currentColor","strokeWidth":1.2,"strokeLinejoin":"round"}]],"wifiOff":[["path",{"d":"M2 14.5C2 16.9853 4.01472 19 6.5 19H18.5C18.659 19 18.8155 18.9894 18.9689 18.9689L7.05025 7.05026C6.15091 7.94961 5.54744 9.03279 5.23984 10.1788C3.36791 10.7238 2 12.4522 2 14.5Z","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round","className":"eb-icon-tint"}],["path",{"d":"M7.05025 7.05025C6.15091 7.9496 5.54744 9.03278 5.23984 10.1788C3.36791 10.7238 2 12.4522 2 14.5C2 16.9853 4.01472 19 6.5 19H18.5C18.659 19 18.8155 18.9894 18.9689 18.9689M10.7659 5.10902C12.9427 4.72115 15.2677 5.36823 16.9497 7.05025C18.3256 8.4261 19.009 10.2322 18.9999 12.0354C20.6961 12.278 22 13.7367 22 15.5C22 15.7611 21.9714 16.0155 21.9172 16.2603","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}],["path",{"d":"M4 4L20 20","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round"}]],"sun":[["circle",{"cx":12.0,"cy":12.0,"r":4.0,"className":"eb-icon-tint"}],["circle",{"cx":12.0,"cy":12.0,"r":4.0,"stroke":"currentColor","strokeWidth":1.2,"strokeLinejoin":"round"}],["path",{"d":"M20 12H21","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round"}],["path",{"d":"M3 12H4","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round"}],["path",{"d":"M12 20L12 21","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round"}],["path",{"d":"M12 3L12 4","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round"}],["path",{"d":"M17.6569 17.6569L18.364 18.364","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round"}],["path",{"d":"M5.63605 5.63605L6.34315 6.34315","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round"}],["path",{"d":"M6.34314 17.6569L5.63603 18.364","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round"}],["path",{"d":"M18.364 5.63605L17.6568 6.34315","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round"}]],"star":[["path",{"d":"M12 2L15.1035 8.72839L22.4616 9.60081L17.0216 14.6316L18.4656 21.8992L12 18.28L5.53437 21.8992L6.97843 14.6316L1.53839 9.60081L8.89651 8.72839L12 2Z","className":"eb-icon-tint"}],["path",{"d":"M12 2L15.1035 8.72839L22.4616 9.60081L17.0216 14.6316L18.4656 21.8992L12 18.28L5.53437 21.8992L6.97843 14.6316L1.53839 9.60081L8.89651 8.72839L12 2Z","stroke":"currentColor","strokeWidth":1.2,"strokeLinejoin":"round"}]],"users":[["path",{"d":"M15 15H8.99998C7.18822 15 5.6578 16.2045 5.16583 17.8564C6.81645 19.7808 9.26583 21 12 21C14.7341 21 17.1835 19.7808 18.8341 17.8564C18.3421 16.2045 16.8117 15 15 15Z","className":"eb-icon-tint"}],["path",{"d":"M21 12C21 13.8569 20.4376 15.5825 19.4739 17.0157C17.858 19.4189 15.1136 21 12 21C8.88636 21 6.14202 19.4189 4.52609 17.0157C3.56237 15.5825 3 13.8569 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z","stroke":"currentColor","strokeWidth":1.2}],["path",{"d":"M13 9C13 9.55228 12.5523 10 12 10V12C13.6569 12 15 10.6569 15 9H13ZM12 10C11.4477 10 11 9.55228 11 9H9C9 10.6569 10.3431 12 12 12V10ZM11 9C11 8.44772 11.4477 8 12 8V6C10.3431 6 9 7.34315 9 9H11ZM12 8C12.5523 8 13 8.44772 13 9H15C15 7.34315 13.6569 6 12 6V8Z","fill":"currentColor"}],["path",{"d":"M5.16583 17.8564L4.20743 17.571L4.05179 18.0936L4.4068 18.5074L5.16583 17.8564ZM18.8341 17.8564L19.5932 18.5074L19.9482 18.0936L19.7925 17.571L18.8341 17.8564ZM8.99998 16H15V14H8.99998V16ZM8.99998 14C6.73381 14 4.82218 15.5068 4.20743 17.571L6.12423 18.1418C6.49342 16.9022 7.64264 16 8.99998 16V14ZM12 20C9.56986 20 7.39361 18.9177 5.92487 17.2054L4.4068 18.5074C6.23929 20.6439 8.9618 22 12 22V20ZM15 16C16.3573 16 17.5065 16.9022 17.8757 18.1418L19.7925 17.571C19.1778 15.5068 17.2661 14 15 14V16ZM18.0751 17.2054C16.6063 18.9177 14.4301 20 12 20V22C15.0381 22 17.7607 20.6439 19.5932 18.5074L18.0751 17.2054Z","fill":"currentColor"}]],"search":[["path",{"d":"M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z","className":"eb-icon-tint"}],["path",{"d":"M21 21L16.6569 16.6569M16.6569 16.6569C18.1046 15.2091 19 13.2091 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19C13.2091 19 15.2091 18.1046 16.6569 16.6569Z","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}]],"bell":[["path",{"d":"M6 10V19H18V10C18 6.68629 15.3137 4 12 4C8.68629 4 6 6.68629 6 10Z","className":"eb-icon-tint"}],["path",{"d":"M6 19V10C6 6.68629 8.68629 4 12 4V4C15.3137 4 18 6.68629 18 10V19M6 19H18M6 19H4M18 19H20","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}],["path",{"d":"M11 22L13 22","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}],["circle",{"cx":12.0,"cy":3.0,"r":1.0,"stroke":"currentColor","strokeWidth":1.2}]],"briefcase":[["path",{"d":"M4 7H20V14C20 15.1046 19.1046 16 18 16H6C4.89543 16 4 15.1046 4 14V7Z","className":"eb-icon-tint"}],["path",{"d":"M5 16H19V19C19 20.1046 18.1046 21 17 21H7C5.89543 21 5 20.1046 5 19V16Z","stroke":"currentColor","strokeWidth":1.2,"strokeLinejoin":"round"}],["path",{"d":"M4 7H20V14C20 15.1046 19.1046 16 18 16H6C4.89543 16 4 15.1046 4 14V7Z","stroke":"currentColor","strokeWidth":1.2,"strokeLinejoin":"round"}],["rect",{"x":12.0,"y":12.0,"width":0.01,"height":0.01,"stroke":"currentColor","strokeWidth":2.0,"strokeLinejoin":"round"}],["path",{"d":"M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5V7H9V5Z","stroke":"currentColor","strokeWidth":1.2,"strokeLinejoin":"round"}]],"file":[["path",{"d":"M7 21C5.89543 21 5 20.1046 5 19V3H13V9H19V19C19 20.1046 18.1046 21 17 21H7Z","className":"eb-icon-tint"}],["path",{"d":"M7 21C5.89543 21 5 20.1046 5 19V3H14L19 8V19C19 20.1046 18.1046 21 17 21H7Z","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}],["path",{"d":"M13 3V9H19","stroke":"currentColor","strokeWidth":1.2,"strokeLinejoin":"round"}],["path",{"d":"M9 13H15","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}],["path",{"d":"M9 17H15","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}]],"award":[["path",{"d":"M10.4768 2.79015C11.2754 1.85159 12.7246 1.85159 13.5232 2.79015L13.5653 2.83966C13.9819 3.32923 14.6084 3.58874 15.2492 3.53712L15.314 3.5319C16.5423 3.43294 17.5671 4.45768 17.4681 5.68604L17.4629 5.75084C17.4113 6.39159 17.6708 7.01809 18.1603 7.43466L18.2099 7.47679C19.1484 8.2754 19.1484 9.7246 18.2099 10.5232L18.1603 10.5653C17.6708 10.9819 17.4113 11.6084 17.4629 12.2492L17.4681 12.314C17.5671 13.5423 16.5423 14.5671 15.314 14.4681L15.2492 14.4629C15.1657 14.4562 15.0825 14.4547 15 14.4584C14.4488 14.4827 13.9277 14.7345 13.5653 15.1603L13.5232 15.2099C12.7246 16.1484 11.2754 16.1484 10.4768 15.2099L10.4347 15.1603C10.0723 14.7345 9.55119 14.4827 9 14.4584C8.91748 14.4547 8.83428 14.4562 8.75084 14.4629L8.68604 14.4681C7.45768 14.5671 6.43294 13.5423 6.5319 12.314L6.53712 12.2492C6.58874 11.6084 6.32923 10.9819 5.83966 10.5653L5.79015 10.5232C4.85159 9.7246 4.85159 8.27539 5.79015 7.47679L5.83966 7.43466C6.32923 7.01809 6.58874 6.39159 6.53712 5.75084L6.5319 5.68604C6.43294 4.45768 7.45768 3.43294 8.68604 3.5319L8.75084 3.53712C9.39159 3.58874 10.0181 3.32923 10.4347 2.83966L10.4768 2.79015Z","className":"eb-icon-tint"}],["path",{"d":"M15 22L14.4453 22.8321C14.7522 23.0366 15.1467 23.0557 15.4719 22.8817C15.797 22.7077 16 22.3688 16 22H15ZM12 20L12.5547 19.168C12.2188 18.944 11.7812 18.944 11.4453 19.168L12 20ZM9 22H8C8 22.3688 8.20298 22.7077 8.52814 22.8817C8.8533 23.0557 9.24784 23.0366 9.5547 22.8321L9 22ZM8.75084 3.53712L8.67054 4.53389L8.75084 3.53712ZM10.4347 2.83966L9.67305 2.19162L9.67305 2.19162L10.4347 2.83966ZM6.5319 5.68604L5.53513 5.76635L6.5319 5.68604ZM8.68604 3.5319L8.76635 2.53513L8.68604 3.5319ZM5.83966 7.43466L6.4877 8.19627L6.4877 8.19627L5.83966 7.43466ZM6.53712 5.75084L7.53389 5.67054L6.53712 5.75084ZM5.79015 10.5232L5.14211 11.2848L5.14211 11.2848L5.79015 10.5232ZM5.79015 7.47679L5.14211 6.71518L5.14211 6.71518L5.79015 7.47679ZM6.53712 12.2492L5.54035 12.1689L5.54035 12.1689L6.53712 12.2492ZM5.83966 10.5653L6.4877 9.80373L6.48769 9.80373L5.83966 10.5653ZM8.68604 14.4681L8.76635 15.4649H8.76635L8.68604 14.4681ZM6.5319 12.314L7.52867 12.3943L7.52867 12.3943L6.5319 12.314ZM10.4347 15.1603L11.1963 14.5123L11.1963 14.5123L10.4347 15.1603ZM8.75084 14.4629L8.67054 13.4661H8.67054L8.75084 14.4629ZM13.5232 15.2099L14.2848 15.8579L14.2848 15.8579L13.5232 15.2099ZM10.4768 15.2099L9.71518 15.8579L9.71518 15.8579L10.4768 15.2099ZM15.2492 14.4629L15.3295 13.4661L15.3295 13.4661L15.2492 14.4629ZM13.5653 15.1603L12.8037 14.5123L12.8037 14.5123L13.5653 15.1603ZM17.4681 12.314L18.4649 12.2337L18.4649 12.2337L17.4681 12.314ZM15.314 14.4681L15.2336 15.4649L15.2337 15.4649L15.314 14.4681ZM18.1603 10.5653L18.8084 11.3269L18.8084 11.3269L18.1603 10.5653ZM17.4629 12.2492L16.4661 12.3295L16.4661 12.3295L17.4629 12.2492ZM18.2099 7.47679L18.8579 6.71518L18.8579 6.71518L18.2099 7.47679ZM18.2099 10.5232L17.5618 9.76161L17.5618 9.76161L18.2099 10.5232ZM17.4629 5.75084L16.4661 5.67054V5.67054L17.4629 5.75084ZM18.1603 7.43466L17.5123 8.19627L17.5123 8.19627L18.1603 7.43466ZM15.314 3.5319L15.2337 2.53513L15.2337 2.53513L15.314 3.5319ZM17.4681 5.68604L18.4649 5.76635V5.76635L17.4681 5.68604ZM13.5653 2.83966L14.3269 2.19162L14.3269 2.19161L13.5653 2.83966ZM15.2492 3.53712L15.3295 4.53389H15.3295L15.2492 3.53712ZM13.5232 2.79015L12.7616 3.43819L12.7616 3.43819L13.5232 2.79015ZM10.4768 2.79015L11.2384 3.43819L11.2384 3.43819L10.4768 2.79015ZM9 14.4584L9.0442 13.4593L9 14.4584ZM15.5547 21.168L12.5547 19.168L11.4453 20.8321L14.4453 22.8321L15.5547 21.168ZM11.4453 19.168L8.4453 21.168L9.5547 22.8321L12.5547 20.8321L11.4453 19.168ZM12.7616 3.43819L12.8037 3.4877L14.3269 2.19161L14.2848 2.1421L12.7616 3.43819ZM15.3295 4.53389L15.3943 4.52867L15.2337 2.53513L15.1689 2.54035L15.3295 4.53389ZM16.4713 5.60574L16.4661 5.67054L18.4597 5.83115L18.4649 5.76635L16.4713 5.60574ZM17.5123 8.19627L17.5618 8.2384L18.8579 6.71518L18.8084 6.67305L17.5123 8.19627ZM17.5618 9.76161L17.5123 9.80374L18.8084 11.3269L18.8579 11.2848L17.5618 9.76161ZM16.4661 12.3295L16.4713 12.3943L18.4649 12.2337L18.4597 12.1689L16.4661 12.3295ZM15.3943 13.4713L15.3295 13.4661L15.1689 15.4597L15.2336 15.4649L15.3943 13.4713ZM12.8037 14.5123L12.7616 14.5618L14.2848 15.8579L14.327 15.8084L12.8037 14.5123ZM11.2384 14.5618L11.1963 14.5123L9.67305 15.8084L9.71518 15.8579L11.2384 14.5618ZM8.67054 13.4661L8.60574 13.4713L8.76635 15.4649L8.83115 15.4597L8.67054 13.4661ZM7.52867 12.3943L7.53389 12.3295L5.54035 12.1689L5.53513 12.2337L7.52867 12.3943ZM6.48769 9.80373L6.43818 9.7616L5.14211 11.2848L5.19162 11.3269L6.48769 9.80373ZM6.43818 8.2384L6.4877 8.19627L5.19162 6.67305L5.14211 6.71518L6.43818 8.2384ZM7.53389 5.67054L7.52867 5.60574L5.53513 5.76635L5.54035 5.83115L7.53389 5.67054ZM8.60574 4.52867L8.67054 4.53389L8.83115 2.54035L8.76635 2.53513L8.60574 4.52867ZM11.1963 3.4877L11.2384 3.43819L9.71518 2.14211L9.67305 2.19162L11.1963 3.4877ZM8.67054 4.53389C9.63166 4.61132 10.5714 4.22206 11.1963 3.4877L9.67305 2.19162C9.46477 2.43641 9.15152 2.56616 8.83115 2.54035L8.67054 4.53389ZM7.52867 5.60574C7.47919 4.99156 7.99156 4.47919 8.60574 4.52867L8.76635 2.53513C6.9238 2.38669 5.38669 3.9238 5.53513 5.76635L7.52867 5.60574ZM6.4877 8.19627C7.22206 7.57141 7.61132 6.63165 7.53389 5.67054L5.54035 5.83115C5.56616 6.15152 5.4364 6.46477 5.19162 6.67305L6.4877 8.19627ZM6.43819 9.76161C5.96891 9.3623 5.96891 8.6377 6.43819 8.23839L5.14211 6.71518C3.73427 7.91309 3.73427 10.0869 5.14211 11.2848L6.43819 9.76161ZM7.53389 12.3295C7.61132 11.3683 7.22206 10.4286 6.4877 9.80373L5.19162 11.3269C5.4364 11.5352 5.56616 11.8485 5.54035 12.1689L7.53389 12.3295ZM8.60574 13.4713C7.99156 13.5208 7.47919 13.0084 7.52867 12.3943L5.53513 12.2337C5.38669 14.0762 6.9238 15.6133 8.76635 15.4649L8.60574 13.4713ZM12.7616 14.5618C12.3623 15.0311 11.6377 15.0311 11.2384 14.5618L9.71518 15.8579C10.9131 17.2657 13.0869 17.2657 14.2848 15.8579L12.7616 14.5618ZM16.4713 12.3943C16.5208 13.0084 16.0084 13.5208 15.3943 13.4713L15.2337 15.4649C17.0762 15.6133 18.6133 14.0762 18.4649 12.2337L16.4713 12.3943ZM17.5123 9.80373C16.7779 10.4286 16.3887 11.3683 16.4661 12.3295L18.4597 12.1689C18.4338 11.8485 18.5636 11.5352 18.8084 11.3269L17.5123 9.80373ZM17.5618 8.23839C18.0311 8.6377 18.0311 9.3623 17.5618 9.76161L18.8579 11.2848C20.2657 10.0869 20.2657 7.91309 18.8579 6.71518L17.5618 8.23839ZM16.4661 5.67054C16.3887 6.63165 16.7779 7.57141 17.5123 8.19627L18.8084 6.67305C18.5636 6.46477 18.4338 6.15152 18.4597 5.83115L16.4661 5.67054ZM15.3943 4.52867C16.0084 4.47919 16.5208 4.99156 16.4713 5.60574L18.4649 5.76635C18.6133 3.92381 17.0762 2.38669 15.2337 2.53513L15.3943 4.52867ZM12.8037 3.4877C13.4286 4.22206 14.3683 4.61132 15.3295 4.53389L15.1689 2.54035C14.8485 2.56616 14.5352 2.43641 14.3269 2.19162L12.8037 3.4877ZM14.2848 2.14211C13.0869 0.734269 10.9131 0.734267 9.71518 2.14211L11.2384 3.43819C11.6377 2.96891 12.3623 2.96891 12.7616 3.43819L14.2848 2.14211ZM11.1963 14.5123C10.6527 13.8735 9.87103 13.4959 9.0442 13.4593L8.9558 15.4574C9.23135 15.4696 9.49194 15.5955 9.67305 15.8084L11.1963 14.5123ZM9.0442 13.4593C8.92036 13.4539 8.79559 13.456 8.67054 13.4661L8.83115 15.4597C8.87297 15.4563 8.91459 15.4556 8.9558 15.4574L9.0442 13.4593ZM10 22V14.4584H8V22H10ZM15.3295 13.4661C15.2044 13.456 15.0796 13.4539 14.9558 13.4593L15.0442 15.4574C15.0854 15.4556 15.127 15.4563 15.1689 15.4597L15.3295 13.4661ZM14.9558 13.4593C14.129 13.4959 13.3473 13.8735 12.8037 14.5123L14.3269 15.8084C14.5081 15.5955 14.7686 15.4696 15.0442 15.4574L14.9558 13.4593ZM14 14.4584V22H16V14.4584H14Z","fill":"currentColor"}],["path",{"d":"M14 8L11 11L10 10","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}]],"shield":[["path",{"d":"M5.60608 5.74025L12 3L18.3939 5.74025C18.7616 5.89783 19 6.25937 19 6.6594V13.5181C19 15.6712 17.8463 17.6593 15.9768 18.7275L12 21L8.02317 18.7275C6.15372 17.6593 5 15.6712 5 13.5181V6.6594C5 6.25937 5.2384 5.89783 5.60608 5.74025Z","className":"eb-icon-tint"}],["path",{"d":"M12 3L12.3939 2.08085C12.1424 1.97305 11.8576 1.97305 11.6061 2.08085L12 3ZM12 21L11.5039 21.8682C11.8113 22.0439 12.1887 22.0439 12.4961 21.8682L12 21ZM18.3939 5.74025L18 6.6594L18.3939 5.74025ZM8.02317 18.7275L7.52703 19.5958L8.02317 18.7275ZM11.6061 2.08085L5.21216 4.82111L6 6.6594L12.3939 3.91915L11.6061 2.08085ZM4 6.6594V13.5181H6V6.6594H4ZM7.52703 19.5958L11.5039 21.8682L12.4961 20.1318L8.51931 17.8593L7.52703 19.5958ZM12.4961 21.8682L16.473 19.5958L15.4807 17.8593L11.5039 20.1318L12.4961 21.8682ZM20 13.5181V6.6594H18V13.5181H20ZM18.7878 4.82111L12.3939 2.08085L11.6061 3.91915L18 6.6594L18.7878 4.82111ZM20 6.6594C20 5.85934 19.5232 5.13626 18.7878 4.82111L18 6.6594H20ZM16.473 19.5958C18.654 18.3495 20 16.0301 20 13.5181H18C18 15.3123 17.0386 16.9691 15.4807 17.8593L16.473 19.5958ZM4 13.5181C4 16.0301 5.346 18.3495 7.52703 19.5958L8.51931 17.8593C6.96143 16.9691 6 15.3123 6 13.5181H4ZM5.21216 4.82111C4.47679 5.13626 4 5.85934 4 6.6594H6L6 6.6594L5.21216 4.82111Z","fill":"currentColor"}],["path",{"d":"M15 10L11 14L9 12","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}]],"calendar":[["path",{"d":"M4 8H20V18C20 19.1046 19.1046 20 18 20H6C4.89543 20 4 19.1046 4 18V8Z","className":"eb-icon-tint"}],["path",{"d":"M4 4H20V18C20 19.1046 19.1046 20 18 20H6C4.89543 20 4 19.1046 4 18V4Z","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}],["path",{"d":"M4 8H20","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}],["path",{"d":"M16 3V5","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}],["path",{"d":"M8 3V5","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}]],"trendUp":[["path",{"d":"M3 17L9 11L13 15L21 7","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}],["path",{"d":"M17 7H21V11","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}]],"lightning":[["path",{"d":"M6 14L13 2V10H18L11 22V14H6Z","className":"eb-icon-tint"}],["path",{"d":"M6 14L13 2V10H18L11 22V14H6Z","stroke":"currentColor","strokeWidth":1.2,"strokeLinejoin":"round"}]],"send":[["path",{"d":"M7.23983 4.53465L19.1842 10.1925C20.7093 10.9149 20.7093 13.0851 19.1842 13.8075L7.23983 19.4653C5.82469 20.1357 4.22297 18.9933 4.39589 17.437L4.97546 12.2209C4.99177 12.0741 4.99177 11.9259 4.97546 11.7791L4.39589 6.56299C4.22297 5.0067 5.82469 3.86433 7.23983 4.53465Z","className":"eb-icon-tint"}],["path",{"d":"M5 12L4.39589 6.56299C4.22297 5.0067 5.82469 3.86433 7.23983 4.53465L19.1842 10.1925C20.7093 10.9149 20.7093 13.0851 19.1842 13.8075L7.23983 19.4653C5.82469 20.1357 4.22297 18.9933 4.39589 17.437L5 12ZM5 12H12","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}]],"play":[["path",{"d":"M19 10.2679C20.3333 11.0377 20.3333 12.9623 19 13.7321L10 18.9282C8.66667 19.698 7 18.7358 7 17.1962L7 6.80385C7 5.26425 8.66667 4.302 10 5.0718L19 10.2679Z","className":"eb-icon-tint"}],["path",{"d":"M19 10.2679C20.3333 11.0377 20.3333 12.9623 19 13.7321L10 18.9282C8.66667 19.698 7 18.7358 7 17.1962L7 6.80385C7 5.26425 8.66667 4.302 10 5.0718L19 10.2679Z","stroke":"currentColor","strokeWidth":1.2,"strokeLinejoin":"round"}]],"settings":[["path",{"fillRule":"evenodd","clipRule":"evenodd","d":"M3.40064 9.34463C3.79373 8.07055 4.46885 6.88134 5.39859 5.87924L6.99997 6.8038C8.3333 7.5736 9.99997 6.61135 9.99997 5.07175V3.22263C11.3327 2.9185 12.7001 2.92844 14.0001 3.22504L14.0001 5.07178C14.0001 6.61138 15.6667 7.57363 17.0001 6.80383L18.6011 5.87947C19.0491 6.36355 19.4506 6.90473 19.7943 7.50004C20.1379 8.09533 20.4059 8.71356 20.6011 9.34357L19 10.2679C17.6667 11.0377 17.6667 12.9622 19 13.732L20.5994 14.6554C20.2063 15.9295 19.5312 17.1187 18.6015 18.1208L17.0001 17.1963C15.6667 16.4265 14.0001 17.3887 14.0001 18.9283V20.7775C12.6674 21.0816 11.2999 21.0716 9.99997 20.775L9.99997 18.9282C9.99997 17.3886 8.3333 16.4264 6.99997 17.1962L5.39892 18.1206C4.95091 17.6365 4.54949 17.0953 4.2058 16.5C3.8621 15.9047 3.59414 15.2865 3.39893 14.6564L4.99994 13.7321C6.33328 12.9623 6.33328 11.0378 4.99994 10.268L3.40064 9.34463ZM12 14C13.1046 14 14 13.1046 14 12C14 10.8955 13.1046 10 12 10C10.8955 10 10 10.8955 10 12C10 13.1046 10.8955 14 12 14Z","className":"eb-icon-tint"}],["circle",{"cx":12.0,"cy":12.0,"r":2.0,"stroke":"currentColor","strokeWidth":1.2}],["path",{"d":"M5.39856 5.87922L5.89856 5.01319C5.4945 4.77991 4.98282 4.85704 4.66548 5.19907L5.39856 5.87922ZM3.40061 9.3446L2.44506 9.04978C2.3075 9.49562 2.49654 9.97734 2.90061 10.2106L3.40061 9.3446ZM3.3989 14.6564L2.8989 13.7904C2.49444 14.0239 2.30548 14.5063 2.4437 14.9524L3.3989 14.6564ZM5.39889 18.1205L4.66498 18.7998C4.9822 19.1425 5.49443 19.2201 5.89889 18.9866L5.39889 18.1205ZM9.99994 20.775L8.99994 20.775C8.99994 21.2416 9.3226 21.6462 9.77749 21.7499L9.99994 20.775ZM14 20.7774L14.2225 21.7524C14.6774 21.6486 15 21.244 15 20.7774L14 20.7774ZM18.6014 18.1208L18.1014 18.9868C18.5055 19.2201 19.0172 19.143 19.3345 18.801L18.6014 18.1208ZM20.5994 14.6554L21.5549 14.9502C21.6925 14.5044 21.5035 14.0227 21.0994 13.7894L20.5994 14.6554ZM20.6011 9.34354L21.1011 10.2096C21.5055 9.97606 21.6945 9.49368 21.5563 9.04758L20.6011 9.34354ZM18.6011 5.87944L19.335 5.20019C19.0178 4.85744 18.5055 4.7799 18.1011 5.01342L18.6011 5.87944ZM14 3.22501L15 3.22501C15 2.75843 14.6774 2.35386 14.2225 2.25007L14 3.22501ZM9.99994 3.2226L9.77746 2.24767C9.32259 2.35147 8.99995 2.75603 8.99995 3.2226L9.99994 3.2226ZM14 5.07175L13 5.07175L14 5.07175ZM19 13.732L18.5 14.598L19 13.732ZM17 17.1962L16.5 18.0623L17 17.1962ZM4.99992 13.7321L5.49992 14.5981L4.99992 13.7321ZM6.99994 6.80377L6.49994 7.6698L6.99994 6.80377ZM4.35616 9.63943C4.70592 8.50582 5.3062 7.44904 6.13164 6.55936L4.66548 5.19907C3.63145 6.31358 2.8815 7.63523 2.44506 9.04978L4.35616 9.63943ZM5.0718 16C4.76558 15.4696 4.52743 14.9199 4.3541 14.3605L2.4437 14.9524C2.6608 15.653 2.95857 16.3398 3.33975 17L5.0718 16ZM6.13281 17.4413C5.73503 17.0115 5.37801 16.5304 5.0718 16L3.33975 17C3.72092 17.6602 4.16675 18.2614 4.66498 18.7998L6.13281 17.4413ZM13.7776 19.8025C12.5943 20.0725 11.379 20.064 10.2224 19.8001L9.77749 21.7499C11.2207 22.0793 12.7403 22.0906 14.2225 21.7524L13.7776 19.8025ZM19.6438 14.3606C19.2941 15.4942 18.6938 16.551 17.8684 17.4407L19.3345 18.801C20.3685 17.6864 21.1185 16.3648 21.5549 14.9502L19.6438 14.3606ZM18.9282 8.00001C19.2344 8.53038 19.4726 9.08013 19.6459 9.63951L21.5563 9.04758C21.3392 8.34693 21.0414 7.66021 20.6603 7.00001L18.9282 8.00001ZM17.8672 6.55869C18.265 6.98849 18.622 7.46962 18.9282 8.00001L20.6603 7.00001C20.2791 6.33978 19.8332 5.73854 19.335 5.20019L17.8672 6.55869ZM10.2224 4.19754C11.4056 3.92752 12.621 3.93605 13.7776 4.19996L14.2225 2.25007C12.7792 1.92076 11.2597 1.90942 9.77746 2.24767L10.2224 4.19754ZM10.9999 5.07172L10.9999 3.2226L8.99995 3.2226L8.99994 5.07172L10.9999 5.07172ZM7.49995 5.93775L5.89856 5.01319L4.89856 6.74524L6.49994 7.6698L7.49995 5.93775ZM4.49992 12.866L2.8989 13.7904L3.8989 15.5224L5.49992 14.5981L4.49992 12.866ZM5.49992 9.40194L3.90061 8.47858L2.90061 10.2106L4.49992 11.134L5.49992 9.40194ZM10.9999 20.775L10.9999 18.9282L8.99994 18.9282L8.99994 20.775L10.9999 20.775ZM6.49994 16.3301L4.89889 17.2545L5.89889 18.9866L7.49994 18.0622L6.49994 16.3301ZM19.1014 17.2548L17.5 16.3302L16.5 18.0623L18.1014 18.9868L19.1014 17.2548ZM15 20.7774L15 18.9283L13 18.9283L13 20.7774L15 20.7774ZM20.1011 8.47752L18.5 9.40189L19.5 11.1339L21.1011 10.2096L20.1011 8.47752ZM21.0994 13.7894L19.5 12.866L18.5 14.598L20.0994 15.5214L21.0994 13.7894ZM15 5.07175L15 3.22501L13 3.22501L13 5.07175L15 5.07175ZM18.1011 5.01342L16.5 5.93777L17.5 7.66982L19.1011 6.74547L18.1011 5.01342ZM13 5.07175C13 7.38115 15.5 8.82452 17.5 7.66982L16.5 5.93777C15.8334 6.32267 15 5.84155 15 5.07175L13 5.07175ZM18.5 9.40189C16.5 10.5566 16.5 13.4433 18.5 14.598L19.5 12.866C18.8334 12.4811 18.8334 11.5188 19.5 11.1339L18.5 9.40189ZM17.5 16.3302C15.5 15.1755 13 16.6189 13 18.9283L15 18.9283C15 18.1585 15.8334 17.6774 16.5 18.0623L17.5 16.3302ZM10.9999 18.9282C10.9999 16.6188 8.49994 15.1754 6.49994 16.3301L7.49994 18.0622C8.16661 17.6773 8.99994 18.1584 8.99994 18.9282L10.9999 18.9282ZM5.49992 14.5981C7.49992 13.4434 7.49992 10.5566 5.49992 9.40194L4.49992 11.134C5.16659 11.5189 5.16658 12.4811 4.49992 12.866L5.49992 14.5981ZM8.99994 5.07172C8.99995 5.84152 8.16661 6.32265 7.49995 5.93775L6.49994 7.6698C8.49994 8.8245 10.9999 7.38113 10.9999 5.07172L8.99994 5.07172Z","fill":"currentColor"}]],"category":[["circle",{"cx":17.0,"cy":7.0,"r":3.0,"className":"eb-icon-tint"}],["circle",{"cx":7.0,"cy":17.0,"r":3.0,"className":"eb-icon-tint"}],["path",{"d":"M14 14H20V19C20 19.5523 19.5523 20 19 20H15C14.4477 20 14 19.5523 14 19V14Z","className":"eb-icon-tint"}],["path",{"d":"M4 4H10V9C10 9.55228 9.55228 10 9 10H5C4.44772 10 4 9.55228 4 9V4Z","className":"eb-icon-tint"}],["circle",{"cx":17.0,"cy":7.0,"r":3.0,"stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}],["circle",{"cx":7.0,"cy":17.0,"r":3.0,"stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}],["path",{"d":"M14 14H20V19C20 19.5523 19.5523 20 19 20H15C14.4477 20 14 19.5523 14 19V14Z","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}],["path",{"d":"M4 4H10V9C10 9.55228 9.55228 10 9 10H5C4.44772 10 4 9.55228 4 9V4Z","stroke":"currentColor","strokeWidth":1.2,"strokeLinecap":"round","strokeLinejoin":"round"}]]};

  function Icon(props) {
    var parts = ICONS[props.name] || ICONS.info;
    return h('svg', { className: cx('eb-icon', props.size === 'sm' && 'eb-icon-sm', props.className), viewBox: '0 0 24 24', 'aria-hidden': props.label ? undefined : 'true', role: props.label ? 'img' : undefined, 'aria-label': props.label },
      parts.map(function (p, i) { return h(p[0], Object.assign({ key: i }, p[1])); }));
  }

  /* Screen: sets the mode. device = 'mobile' | 'desktop' | 'auto' (auto switches at 1024px). */
  function Screen(props) {
    var device = props.device || 'auto';
    var style = Object.assign({}, props.width ? { width: props.width } : null, props.style);
    return h('div', { className: cx('eb-screen', 'eb-' + device, props.className), style: style }, props.children);
  }

  function Button(props) {
    var variant = props.variant || 'primary';
    var rest = Object.assign({}, props);
    ['variant', 'iconBefore', 'iconAfter', 'loading', 'fullWidth', 'className', 'children'].forEach(function (k) { delete rest[k]; });
    return h('button', Object.assign({ type: 'button' }, rest, {
      className: cx('eb-btn', 'eb-btn-' + variant, props.fullWidth && 'eb-btn-full', props.className),
      'aria-busy': props.loading ? 'true' : undefined,
      disabled: props.disabled
    }),
      props.loading ? h('span', { className: 'eb-btn-spinner', 'aria-hidden': 'true' }) : (props.iconBefore ? h(Icon, { name: props.iconBefore, size: 'sm' }) : null),
      h('span', null, props.children),
      !props.loading && props.iconAfter ? h(Icon, { name: props.iconAfter, size: 'sm' }) : null);
  }

  var uid = 0;
  function useId(prefix) { var r = useRef(null); if (r.current === null) { uid += 1; r.current = prefix + uid; } return r.current; }

  function TextInput(props) {
    var id = useId('eb-in-');
    var hintId = id + '-hint';
    var attention = !!props.attention;
    var hint = attention ? props.attention : props.hint;
    return h('div', { className: 'eb-field' },
      props.label ? h('label', { className: 'eb-label', htmlFor: id }, props.label) : null,
      h('div', { className: 'eb-input-wrap' },
        props.prefix ? h('span', { className: 'eb-input-prefix', 'aria-hidden': 'true' }, props.prefix) : null,
        h('input', {
          id: id, className: cx('eb-input', props.prefix && 'has-prefix'), type: props.type || 'text',
          inputMode: props.inputMode, placeholder: props.placeholder, defaultValue: props.defaultValue, value: props.value,
          onChange: props.onChange, disabled: props.disabled, autoComplete: props.autoComplete,
          'aria-invalid': attention ? 'true' : undefined, 'aria-describedby': hint ? hintId : undefined
        })),
      hint ? h('p', { id: hintId, className: cx('eb-hint', attention && 'eb-hint-attention') }, attention ? h(Icon, { name: 'info', size: 'sm' }) : null, h('span', null, hint)) : null);
  }

  function OtpInput(props) {
    var length = props.length || 6;
    var init = (props.defaultValue || '').split('');
    var st = useState(function () { var a = []; for (var i = 0; i < length; i++) a.push(init[i] || ''); return a; });
    var vals = st[0], setVals = st[1];
    var refs = useRef([]);
    function onChange(i, e) {
      // one digit typed, or a whole code pasted / autofilled: spread it over the boxes
      var d = e.target.value.replace(/\D/g, '').slice(0, length - i);
      var next = vals.slice(); next[i] = '';
      d.split('').forEach(function (c, k) { next[i + k] = c; }); setVals(next);
      if (d) refs.current[Math.min(i + d.length, length - 1)].focus();
    }
    function onKey(i, e) { if (e.key === 'Backspace' && !vals[i] && refs.current[i - 1]) refs.current[i - 1].focus(); }
    return h('div', { className: 'eb-field' },
      props.label ? h('span', { className: 'eb-label' }, props.label) : null,
      h('div', { className: 'eb-otp', role: 'group', 'aria-label': props.label || 'Code' },
        vals.map(function (v, i) {
          return h('input', {
            key: i, ref: function (el) { refs.current[i] = el; }, className: cx('eb-otp-box', v && 'is-filled'),
            inputMode: 'numeric', autoComplete: i === 0 ? 'one-time-code' : 'off', value: v, onFocus: function (e) { e.target.select(); },
            'aria-label': 'Digit ' + (i + 1) + ' of ' + length, onChange: function (e) { onChange(i, e); }, onKeyDown: function (e) { onKey(i, e); }
          });
        })),
      props.hint ? h('p', { className: 'eb-hint' }, props.hint) : null);
  }

  function Choice(kind, props) {
    return h('label', { className: cx('eb-choice', props.card && 'eb-choice-card') },
      h('input', { type: kind, name: props.name, value: props.value, defaultChecked: props.defaultChecked, checked: props.checked, onChange: props.onChange, disabled: props.disabled }),
      h('span', { className: cx('eb-choice-mark', kind === 'checkbox' ? 'eb-choice-box' : 'eb-choice-dot'), 'aria-hidden': 'true' }, kind === 'checkbox' ? h(Icon, { name: 'check' }) : null),
      h('span', { className: 'eb-choice-text' }, h('span', null, props.label), props.hint ? h('span', { className: 'eb-choice-hint' }, props.hint) : null));
  }
  function Checkbox(props) { return Choice('checkbox', props); }
  function Radio(props) { return Choice('radio', props); }

  function Card(props) {
    var head = (props.icon || props.title) ? h('div', { className: 'eb-card-head' },
      props.icon ? h('span', { className: 'eb-card-icon' }, h(Icon, { name: props.icon })) : null,
      h('div', { style: { display: 'flex', flexDirection: 'column' } },
        props.title ? h('h3', { className: 'eb-text-heading' }, props.title) : null,
        props.meta ? h('p', { className: 'eb-text-small' }, props.meta) : null),
      props.onClick ? h(Icon, { name: 'chevronRight', className: 'eb-card-chevron' }) : null) : null;
    var tag = props.onClick ? 'button' : 'div';
    return h(tag, { className: cx('eb-card', props.onClick && 'eb-card-action', props.className), onClick: props.onClick, type: props.onClick ? 'button' : undefined },
      head, props.children);
  }

  /* Same course picture as the landing page (edubridgelearning-landing/site/shared/banner.css): short name, a few words, Riya's pose, two faded icons */
  var COURSE_ART = {
    voice: ['VOICE', 'speak English', 'wave', 'mic', 'star'],
    digital: ['AI:RISE', 'build with AI', 'think', 'lightning', 'trendUp'],
    career: ['EDGE', 'get job-ready', 'happy', 'briefcase', 'award']
  };
  function CourseCard(props) {
    var art = COURSE_ART[props.tone] || COURSE_ART.voice;
    return h('article', { className: 'eb-card eb-course' },
      h('div', { className: cx('eb-course-art', 'is-' + props.tone) },
        h(Icon, { name: art[3] }), h(Icon, { name: art[4] }),
        h('span', { className: 'eb-course-art-text', 'aria-hidden': 'true' }, h('b', null, art[0]), h('i', null, art[1])),
        h('img', { src: 'img/riya/' + art[2] + '.webp', alt: '', width: 512, height: 380 }),
        props.tag ? h('span', { className: 'eb-pill' }, props.tag) : null),
      h('div', { className: 'eb-course-body' },
        props.programme ? h('span', { className: 'eb-course-year' }, props.programme) : null,
        h('h3', { className: 'eb-text-heading' }, props.title),
        props.description ? h('p', { className: 'eb-text-small' }, props.description) : null,
        h('div', { className: 'eb-course-meta' },
          props.duration ? h('span', null, h(Icon, { name: 'clock', size: 'sm' }), props.duration) : null,
          props.place ? h('span', null, h(Icon, { name: 'users', size: 'sm' }), props.place) : null),
        props.progress != null ? h(ProgressBar, { value: props.progress, label: 'Your progress' }) : null,
        props.action ? h(Button, { variant: props.progress != null ? 'primary' : 'secondary', fullWidth: true, iconAfter: 'arrowRight', onClick: props.onAction }, props.action) : null));
  }

  function ProgressBar(props) {
    var value = Math.max(0, Math.min(100, props.value || 0));
    if (props.steps) {
      var bars = [];
      for (var i = 0; i < props.steps; i++) bars.push(h('span', { key: i, className: i < (props.current || 0) ? 'is-done' : '' }));
      return h('div', { className: 'eb-progress' },
        props.label ? h('div', { className: 'eb-progress-top' }, h('strong', null, props.label), h('span', null, 'Step ' + (props.current || 0) + ' of ' + props.steps)) : null,
        h('div', { className: 'eb-steps', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': props.steps, 'aria-valuenow': props.current || 0, 'aria-label': props.label || 'Steps' }, bars));
    }
    return h('div', { className: 'eb-progress' },
      props.label ? h('div', { className: 'eb-progress-top' }, h('strong', null, props.label), h('span', null, props.valueText || (value + '%'))) : null,
      h('div', { className: 'eb-progress-track', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': value, 'aria-label': props.label || 'Progress' },
        h('div', { className: cx('eb-progress-fill', props.tone && 'is-' + props.tone), style: { width: value + '%' } })));
  }

  var DEFAULT_TABS = [
    { id: 'today', label: 'Today', icon: 'home' },
    { id: 'journey', label: 'Journey', icon: 'journey' },
    { id: 'riya', label: 'Riya', icon: 'riya' },
    { id: 'profile', label: 'Profile', icon: 'profile' }
  ];
  /* DS3: edubridgelearning.com places. Desktop sidebar groups them (Veylix); mobile shows the four marked tab. */
  /* Bottom of the desktop side nav: account actions (Support replaces the old 'Need help?' card). Pass footer=[] to hide. */
  var DEFAULT_FOOTER = [{ id: 'settings', label: 'Settings', icon: 'settings' }, { id: 'support', label: 'Support', icon: 'help' }, { id: 'logout', label: 'Log out', icon: 'logout' }];
  var DEFAULT_GROUPS = [
    { label: 'Learn', items: [{ id: 'today', label: 'Home', icon: 'home', tab: true }, { id: 'courses', label: 'Courses', icon: 'book', tab: true }, { id: 'tests', label: 'Assessments', icon: 'award' }] },
    { label: 'Career', items: [{ id: 'resume', label: 'Resume', icon: 'file' }, { id: 'interview', label: 'Interview practice', icon: 'mic' }, { id: 'jobs', label: 'Jobs', icon: 'briefcase', tab: true }] },
    { label: 'You', items: [{ id: 'profile', label: 'Profile', icon: 'profile', tab: true }, { id: 'consent', label: 'Consent & documents', icon: 'shield' }] }
  ];
  /* AppNav: floating bottom bar on mobile, grouped floating sidebar on desktop. */
  function AppNav(props) {
    var groups = props.groups || (props.items ? [{ label: '', items: props.items }] : DEFAULT_GROUPS);
    var tabs = props.items || [].concat.apply([], groups.map(function (g) { return g.items; })).filter(function (t) { return t.tab; });
    var st = useState(props.current || tabs[0].id);
    var current = st[0], setCurrent = st[1];
    var cs = useState(!!props.collapsed), collapsed = cs[0];
    function toggle() { cs[1](!collapsed); if (props.onToggle) props.onToggle(!collapsed); }
    function item(t, desktop) {
      return h('button', { key: t.id, type: 'button', className: 'eb-nav-item', 'data-label': t.label, 'aria-current': current === t.id ? 'page' : undefined, onClick: function () { setCurrent(t.id); if (props.onChange) props.onChange(t.id); } },
        desktop ? h(Icon, { name: t.icon, size: 'sm' }) : h('span', { className: 'eb-nav-iconwrap' }, h(Icon, { name: t.icon })),
        h('span', { className: 'eb-nav-label' }, t.label));
    }
    /* Item with children: the label opens its page, the chevron only shows or hides the list (remembered between pages). */
    var kids = [].concat.apply([], groups.map(function (g) { return g.items; })).filter(function (t) { return t.children; });
    var os = useState(function () { var o = {}; kids.forEach(function (t) { try { o[t.id] = localStorage.getItem('eb-nav-' + t.id) !== 'closed'; } catch (e) { o[t.id] = true; } }); return o; });
    var open = os[0];
    function toggleTree(id) { var o = Object.assign({}, open); o[id] = !o[id]; os[1](o); try { localStorage.setItem('eb-nav-' + id, o[id] ? 'open' : 'closed'); } catch (e) {} }
    function tree(t) {
      var isOpen = open[t.id], inside = t.children.some(function (c) { return c.id === current; });
      return h('div', { key: t.id, className: cx('eb-nav-tree', isOpen && 'is-open', !isOpen && inside && 'has-current') },
        h('div', { className: 'eb-nav-tree-head' }, item(t, true),
          h('button', { type: 'button', className: 'eb-nav-chevron', 'aria-label': (isOpen ? 'Hide ' : 'Show ') + t.label + ' list', 'aria-expanded': isOpen, onClick: function () { toggleTree(t.id); } }, h(Icon, { name: 'chevronRight', size: 'sm' }))),
        isOpen ? h('div', { className: 'eb-nav-sub', role: 'group', 'aria-label': t.label }, t.children.map(function (c) { return item(c, true); })) : null);
    }
    if (props.device === 'desktop') {
      /* Collapsed = 76px icon rail (Veylix). Width snaps, labels fade back in on open: no width animation, so it stays smooth on low-end PCs. */
      return h('nav', { className: cx('eb-nav-top', collapsed && 'is-collapsed'), 'aria-label': 'Main' },
        h('span', { className: 'eb-nav-brand' }, props.brand ? [h('i', { key: 'i', 'aria-hidden': 'true' }), props.brand] : [h('img', { key: 'l', className: 'eb-nav-logo', src: LOGO_SRC, alt: 'EduBridge Learning' }), h('img', { key: 'm', className: 'eb-nav-mark', src: LOGO_MARK_SRC, alt: 'EduBridge Learning' })],
          h('button', { type: 'button', className: 'eb-nav-toggle', 'aria-label': collapsed ? 'Expand menu' : 'Collapse menu', 'aria-expanded': !collapsed, onClick: toggle }, h(Icon, { name: 'chevronRight', size: 'sm' }))),
        groups.map(function (g, i) { return h('div', { key: i, className: 'eb-nav-group', role: 'group', 'aria-label': g.label || undefined }, g.label ? h('span', { className: 'eb-nav-group-label', 'aria-hidden': 'true' }, g.label) : null, g.items.map(function (t) { return t.children ? tree(t) : item(t, true); })); }),
        /* Settings + Support sit under a divider after the last group; Log out stays pinned at the bottom. */
        h('hr', { className: 'eb-nav-divider' }),
        h('div', { className: 'eb-nav-group', role: 'group', 'aria-label': 'Account' }, (props.footer || DEFAULT_FOOTER).filter(function (t) { return t.id !== 'logout'; }).map(function (t) { return item(t, true); })),
        h('span', { className: 'eb-nav-spacer' }),
        h('div', { className: 'eb-nav-group eb-nav-foot' }, (props.footer || DEFAULT_FOOTER).filter(function (t) { return t.id === 'logout'; }).map(function (t) { return item(t, true); })));
    }
    return h('nav', { className: 'eb-nav-bottom', 'aria-label': 'Main' }, tabs.map(function (t) { return item(t, false); }));
  }

  /* Sheet: bottom sheet on mobile, centred dialog on desktop. Render inside a Screen. */
  /* Keyboard and focus follow Radix Dialog: focus moves in, Tab stays inside, Esc closes, focus returns. */
  function Sheet(props) {
    var ref = React.useRef(null);
    React.useEffect(function () {
      var el = ref.current, prev = document.activeElement;
      if (props.autoFocus !== false && el) { var first = el.querySelector('.eb-sheet-actions .eb-btn') || el; first.focus({ preventScroll: true }); }
      return function () { if (props.autoFocus !== false && prev && prev.focus && document.contains(prev)) prev.focus({ preventScroll: true }); };
    }, []);
    function onKey(e) {
      if (e.key === 'Escape' && props.onClose) { e.stopPropagation(); props.onClose(); return; }
      if (e.key !== 'Tab') return;
      var f = Array.prototype.filter.call(ref.current.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'), function (el) { return el.getClientRects().length > 0; });
      if (!f.length) return;
      var a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
    return h('div', { className: 'eb-sheet-stage', style: { minHeight: props.stageHeight || 360 } },
      h('div', { ref: ref, tabIndex: -1, onKeyDown: onKey, className: 'eb-sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': props.title },
        h('span', { className: 'eb-sheet-handle', 'aria-hidden': 'true' }),
        h('button', { type: 'button', className: 'eb-sheet-close', 'aria-label': 'Close', onClick: props.onClose }, h(Icon, { name: 'close' })),
        props.title ? h('h2', { className: 'eb-text-title' }, props.title) : null,
        props.children,
        props.primary || props.secondary ? h('div', { className: 'eb-sheet-actions' },
          props.primary ? h(Button, { variant: 'primary', fullWidth: props.device !== 'desktop', onClick: props.onPrimary }, props.primary) : null,
          props.secondary ? h(Button, { variant: 'ghost', fullWidth: props.device !== 'desktop', onClick: props.onSecondary }, props.secondary) : null) : null));
  }

  var TOAST_ICON = { success: 'check', attention: 'info', info: 'info' };
  function Toast(props) {
    var tone = props.tone || 'info';
    return h('div', { className: cx('eb-toast', 'eb-toast-' + tone), role: tone === 'attention' ? 'alert' : 'status' },
      h(Icon, { name: props.icon || TOAST_ICON[tone] }),
      h('span', { className: 'eb-toast-msg' }, props.children),
      props.onClose ? h('button', { type: 'button', className: 'eb-toast-close', 'aria-label': 'Dismiss', onClick: props.onClose }, h(Icon, { name: 'close', size: 'sm' })) : null);
  }

  function EmptyState(props) {
    return h('div', { className: 'eb-empty' },
      h('span', { className: 'eb-empty-art' }, h(Icon, { name: props.icon || 'clock' })),
      h('h3', { className: 'eb-text-heading' }, props.title),
      props.text ? h('p', { className: 'eb-text-small' }, props.text) : null,
      props.action ? h(Button, { variant: 'secondary', onClick: props.onAction }, props.action) : null);
  }

  var LOGO_SRC = '/_blob/472f2e904c0e5a2130e807ac18619d11.svg';
  /* EB Learning mark (EB + swoosh + Learning) from the official logo kit's Watermark file, for the collapsed sidebar. */
  var LOGO_MARK_SRC = 'data:image/svg+xml;base64,PHN2ZyBpZD0iTGF5ZXJfMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB2ZXJzaW9uPSIxLjEiIHZpZXdCb3g9IjAgMCA2OSA2NS4wOSI+CiAgCiAgPGRlZnM+CiAgICA8c3R5bGU+CiAgICAgIC5zdDAgewogICAgICAgIGZpbGw6ICMyMTFlMWY7CiAgICAgIH0KCiAgICAgIC5zdDEgewogICAgICAgIGZpbGw6ICMyOTMzNTM7CiAgICAgIH0KICAgIDwvc3R5bGU+CiAgPC9kZWZzPgogIDxnPgogICAgPHBhdGggY2xhc3M9InN0MSIgZD0iTTU5LjA5LDM3LjQzbDEuODcsNS4yM3MtMzAuOTItMTEuNzQtNTYuNTUsNS44YzAsMCwyMS43MS0xOC41Miw1NC42OC0xMS4wMyIvPgogICAgPHBhdGggY2xhc3M9InN0MCIgZD0iTTY0LjcyLDU0LjQybC0zLjY0LTcuODhzLTM1LjE4LTE1LjA2LTU2LjgxLDEuOTZjMCwwLDIzLjU5LTE2LjQ1LDYwLjQ1LDUuOTIiLz4KICA8L2c+CiAgPGc+CiAgICA8cG9seWdvbiBjbGFzcz0ic3QxIiBwb2ludHM9IjMyLjYgMzIuMDMgMTkuNjMgMzIuMDMgMTkuNjMgMTAuNjcgMzIuNiAxMC42NyAzMi42IDEzLjQ1IDIyLjU4IDEzLjQ1IDIyLjU4IDIwLjAxIDMxLjY3IDIwLjAxIDMxLjY3IDIyLjc4IDIyLjU4IDIyLjc4IDIyLjU4IDI5LjMxIDMyLjYzIDI5LjMxIDMyLjYgMzIuMDMiLz4KICAgIDxwYXRoIGNsYXNzPSJzdDAiIGQ9Ik0zNS4zNSwxMC43aDYuOTFjMS43Mi0uMDksMy40LjQ4LDQuNzEsMS42LDEuMTYsMS4wOCwxLjc5LDIuNiwxLjczLDQuMTguMDMsMS4wMi0uMjgsMi4wMy0uODcsMi44Ni0uNTguOC0xLjM5LDEuNDEtMi4zMiwxLjc1LDEuMTQuMjcsMi4xNC45NCwyLjgxLDEuODguNjkuOTUsMS4wNiwyLjA5LDEuMDQsMy4yNy4wNCwxLjYtLjY0LDMuMTMtMS44NCw0LjE3LTEuMzIsMS4xMi0zLjAyLDEuNjktNC43NCwxLjYxaC03LjQzVjEwLjdaTTM4LjMsMjAuMDRoMy42OGMxLC4wNSwxLjk4LS4yOSwyLjc0LS45NS42OC0uNjMsMS4wNS0xLjUzLDEuMDItMi40Ni4wNC0uOTMtLjM1LTEuODMtMS4wNi0yLjQ0LS44MS0uNjQtMS44My0uOTYtMi44Ni0uOWgtMy41NmwuMDMsNi43NVpNMzguMywyOS40Nmg0LjFjMS4wNS4wNSwyLjA4LS4yOCwyLjkxLS45NC43My0uNjEsMS4xMy0xLjUyLDEuMS0yLjQ3LjA0LS45NC0uMzMtMS44NS0xLTIuNTEtLjgtLjY4LTEuODQtMS4wMi0yLjg5LS45NWgtNC4yNWwuMDMsNi44N1oiLz4KICA8L2c+CiAgPGc+CiAgICA8cGF0aCBjbGFzcz0ic3QxIiBkPSJNMTIuMzEsNTEuNjNoMS44OXYuNzFoLTMuMDR2LTQuNjZoMS4xNXYzLjk0WiIvPgogICAgPHBhdGggY2xhc3M9InN0MSIgZD0iTTE5LjEyLDUwLjc1aC0zLjMyYy4wMi4yNy4xMy40OC4zNC42NC4yLjE2LjQ1LjIzLjc2LjIzLjQzLDAsLjczLS4xNS45MS0uNDVoMS4yNGMtLjEzLjM2LS4zOC42NS0uNzYuODgtLjM3LjIzLS44My4zNC0xLjM3LjM0LS40NCwwLS44My0uMDgtMS4xOC0uMjQtLjM1LS4xNi0uNjItLjM4LS44MS0uNjctLjE5LS4yOS0uMjktLjYyLS4yOS0xcy4xLS43Mi4yOS0xLjAxYy4xOS0uMjkuNDYtLjUxLjgtLjY3LjM0LS4xNi43NC0uMjMsMS4xOS0uMjNzLjgyLjA4LDEuMTYuMjNjLjM0LjE1LjYxLjM2LjguNjQuMTkuMjguMjguNTkuMjguOTUsMCwuMTItLjAxLjI0LS4wMy4zNVpNMTcuOTcsNTAuMTljMC0uMjYtLjExLS40Ni0uMzItLjYxLS4yMS0uMTUtLjQ2LS4yMi0uNzctLjIyLS4yOSwwLS41My4wNy0uNzMuMjItLjIuMTUtLjMxLjM1LS4zNS42MWgyLjE3WiIvPgogICAgPHBhdGggY2xhc3M9InN0MSIgZD0iTTE5Ljk3LDQ5LjQ5Yy4xOC0uMjkuNDMtLjUxLjc1LS42Ny4zMS0uMTYuNjctLjIzLDEuMDUtLjIzLjM0LDAsLjY0LjA2Ljg5LjE3LjI1LjExLjQ2LjI1LjYxLjQydi0uNTNoMS4xNnYzLjdoLTEuMTZ2LS41NGMtLjE1LjE3LS4zNS4zMi0uNjEuNDMtLjI2LjExLS41Ni4xNy0uOS4xNy0uMzgsMC0uNzMtLjA4LTEuMDUtLjI0cy0uNTYtLjM5LS43NS0uNjhjLS4xOC0uMjktLjI3LS42My0uMjctMXMuMDktLjcuMjctLjk5Wk0yMy4xMSw0OS45MWMtLjExLS4xNi0uMjYtLjI5LS40NC0uMzctLjE5LS4wOS0uMzktLjEzLS42LS4xM3MtLjQxLjA0LS41OS4xM2MtLjE4LjA4LS4zMy4yMS0uNDQuMzctLjExLjE2LS4xNy4zNS0uMTcuNThzLjA2LjQyLjE3LjU4Yy4xMS4xNy4yNi4yOS40NC4zOHMuMzguMTMuNTkuMTMuNDEtLjA0LjYtLjEzLjMzLS4yMS40NC0uMzdjLjExLS4xNi4xNi0uMzYuMTYtLjU4cy0uMDUtLjQyLS4xNi0uNThaIi8+CiAgICA8cGF0aCBjbGFzcz0ic3QxIiBkPSJNMjcuMjksNDguNzhjLjI0LS4xMi41MS0uMTkuODItLjE5di45OGgtLjNjLS4zNiwwLS42My4wNy0uODIuMjEtLjE4LjE0LS4yNy4zOC0uMjcuNzJ2MS44NGgtMS4xNXYtMy43aDEuMTV2LjY1Yy4xNS0uMjIuMzQtLjQuNTgtLjUyWiIvPgogICAgPHBhdGggY2xhc3M9InN0MSIgZD0iTTMyLjcxLDQ5LjAxYy4zMy4yOC41LjY3LjUsMS4xNnYyLjE3aC0xLjE1di0yLjA0YzAtLjI5LS4wOS0uNTItLjI3LS42OC0uMTgtLjE2LS40My0uMjQtLjc0LS4yNHMtLjU3LjA4LS43NS4yNGMtLjE4LjE2LS4yNy4zOC0uMjcuNjh2Mi4wNGgtMS4xNXYtMy43aDEuMTV2LjQ2Yy4xNS0uMTYuMzUtLjI5LjU5LS4zOC4yNC0uMDkuNS0uMTQuNzgtLjE0LjU0LDAsLjk4LjE0LDEuMzEuNDJaIi8+CiAgICA8cGF0aCBjbGFzcz0ic3QxIiBkPSJNMzQuMzgsNDguMDVjLS4xMy0uMS0uMi0uMjMtLjItLjM5cy4wNy0uMjkuMi0uMzljLjEzLS4xLjMtLjE2LjUtLjE2cy4zNy4wNS41LjE2Yy4xMy4xLjIuMjMuMi4zOXMtLjA3LjI5LS4yLjM5Yy0uMTMuMS0uMy4xNi0uNS4xNnMtLjM3LS4wNS0uNS0uMTZaTTM1LjQ1LDQ4LjY1djMuN2gtMS4xNXYtMy43aDEuMTVaIi8+CiAgICA8cGF0aCBjbGFzcz0ic3QxIiBkPSJNNDAuNDIsNDkuMDFjLjMzLjI4LjUuNjcuNSwxLjE2djIuMTdoLTEuMTV2LTIuMDRjMC0uMjktLjA5LS41Mi0uMjctLjY4LS4xOC0uMTYtLjQzLS4yNC0uNzQtLjI0cy0uNTcuMDgtLjc1LjI0Yy0uMTguMTYtLjI3LjM4LS4yNy42OHYyLjA0aC0xLjE1di0zLjdoMS4xNXYuNDZjLjE1LS4xNi4zNS0uMjkuNTktLjM4LjI0LS4wOS41LS4xNC43OC0uMTQuNTQsMCwuOTguMTQsMS4zMS40MloiLz4KICAgIDxwYXRoIGNsYXNzPSJzdDEiIGQ9Ik00NC42OSw0OC43NWMuMjYuMTEuNDYuMjUuNjEuNDJ2LS41M2gxLjE2djMuNzJjMCwuMzQtLjA5LjY1LS4yNS45Mi0uMTcuMjctLjQyLjQ4LS43Ni42NC0uMzQuMTYtLjc1LjI0LTEuMjMuMjQtLjY1LDAtMS4xOC0uMTItMS41OS0uMzctLjQxLS4yNC0uNjUtLjU4LS43LTFoMS4xNGMuMDYuMTcuMTkuMy4zOS40LjIuMS40NC4xNS43My4xNS4zMywwLC42LS4wOC44MS0uMjQuMjEtLjE2LjMxLS40MS4zMS0uNzR2LS41N2MtLjE1LjE3LS4zNS4zMi0uNjEuNDNzLS41Ni4xNy0uODkuMTdjLS4zOCwwLS43My0uMDgtMS4wNS0uMjRzLS41Ny0uMzktLjc1LS42OGMtLjE4LS4yOS0uMjctLjYzLS4yNy0xcy4wOS0uNy4yNy0uOTkuNDMtLjUxLjc1LS42N2MuMzEtLjE2LjY3LS4yMywxLjA1LS4yMy4zNCwwLC42NC4wNS44OS4xNlpNNDUuMTMsNDkuOTFjLS4xMS0uMTYtLjI2LS4yOS0uNDQtLjM3LS4xOS0uMDktLjM5LS4xMy0uNi0uMTNzLS40MS4wNC0uNTkuMTNjLS4xOC4wOC0uMzMuMjEtLjQ0LjM3cy0uMTcuMzUtLjE3LjU4LjA2LjQyLjE3LjU4LjI2LjI5LjQ0LjM4Yy4xOC4wOS4zOC4xMy41OS4xM3MuNDEtLjA0LjYtLjEzYy4xOS0uMDkuMzMtLjIxLjQ0LS4zN3MuMTYtLjM2LjE2LS41OC0uMDUtLjQyLS4xNi0uNThaIi8+CiAgPC9nPgo8L3N2Zz4=';
  var RIYA_SRC = '/_blob/0d3c9cec72b8716544ced55e8ff11903.png';
  function Riya(props) {
    return h('div', { className: cx('eb-riya', props.size === 'sm' && 'eb-riya-sm') },
      h('span', { className: 'eb-riya-frame' }, h('img', { src: props.src || RIYA_SRC, alt: props.says ? '' : 'Riya the owl' })),
      props.says ? h('div', { className: 'eb-riya-bubble' }, h('span', { className: 'eb-riya-name' }, 'Riya'), props.says) : null);
  }

  /* ---------- Added after the reference study (17 Dec) ---------- */

  /* LessonHeader: close (X) + progress + "3/10". Top of every lesson or test section. */
  function LessonHeader(props) {
    var total = props.total || 10, current = Math.min(props.current || 0, total);
    return h('div', { className: 'eb-lesson-head' },
      h('button', { type: 'button', className: 'eb-icon-btn', 'aria-label': props.closeLabel || 'Leave lesson', onClick: props.onClose }, h(Icon, { name: 'close' })),
      h('div', { className: 'eb-progress-track', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': total, 'aria-valuenow': current, 'aria-label': props.label || 'Lesson progress' },
        h('div', { className: 'eb-progress-fill is-accent', style: { width: Math.round(current / total * 100) + '%' } })),
      h('span', { className: 'eb-lh-count', 'aria-hidden': 'true' }, current + '/' + total));
  }

  /* HintCard: a kind nudge after a miss. Never says "wrong"; offers a next step. */
  function HintCard(props) {
    var riya = props.from === 'riya';
    return h('div', { className: cx('eb-hint-card', riya && 'is-riya'), role: 'status' },
      h(Icon, { name: props.icon || (riya ? 'riya' : 'info') }),
      h('div', { className: 'eb-hint-body' },
        props.title ? h('strong', { className: 'eb-text-heading' }, props.title) : null,
        h('p', { className: 'eb-text-body', style: { margin: 0 } }, props.children),
        props.action ? h(Button, { variant: 'ghost', onClick: props.onAction }, props.action) : null));
  }

  /* Tabs: Radix Tabs keyboard model (arrows, Home, End move and select; roving tabindex). */
  function Tabs(props) {
    var items = props.items || [];
    var st = React.useState(props.value || (items[0] && items[0].id));
    var value = st[0], setValue = st[1];
    var base = useId('eb-tabs-');
    var refs = React.useRef([]);
    function select(i) { var t = items[i]; if (!t) return; setValue(t.id); if (props.onChange) props.onChange(t.id); if (refs.current[i]) refs.current[i].focus(); }
    function onKey(i, e) {
      var n = items.length, k = e.key, j = null;
      if (k === 'ArrowRight') j = (i + 1) % n; else if (k === 'ArrowLeft') j = (i - 1 + n) % n; else if (k === 'Home') j = 0; else if (k === 'End') j = n - 1;
      if (j !== null) { e.preventDefault(); select(j); }
    }
    var active = items.filter(function (t) { return t.id === value; })[0];
    return h('div', { className: 'eb-tabs' },
      h('div', { className: 'eb-tabs-list', role: 'tablist', 'aria-label': props.label },
        items.map(function (t, i) {
          var on = t.id === value;
          return h('button', { key: t.id, ref: function (el) { refs.current[i] = el; }, type: 'button', role: 'tab', id: base + '-t-' + t.id, className: 'eb-tab',
            'aria-selected': on ? 'true' : 'false', 'aria-controls': base + '-p-' + t.id, tabIndex: on ? 0 : -1,
            onClick: function () { select(i); }, onKeyDown: function (e) { onKey(i, e); } }, t.label);
        })),
      active ? h('div', { className: 'eb-tab-panel', role: 'tabpanel', id: base + '-p-' + active.id, 'aria-labelledby': base + '-t-' + active.id, tabIndex: 0 }, active.content) : null);
  }

  /* Switch: on/off setting with role="switch" (shadcn / Radix Switch, Tetrisly Toggle). */
  function Switch(props) {
    var st = React.useState(!!props.defaultChecked);
    var on = props.checked != null ? props.checked : st[0];
    var id = useId('eb-sw-');
    function toggle() { if (props.disabled) return; st[1](!on); if (props.onChange) props.onChange(!on); }
    return h('div', { className: 'eb-switch-row' },
      h('label', { className: 'eb-switch-text', htmlFor: id },
        h('span', { className: 'eb-text-body', style: { fontWeight: 600 } }, props.label),
        props.hint ? h('span', { className: 'eb-text-small' }, props.hint) : null),
      h('button', { id: id, type: 'button', role: 'switch', className: 'eb-switch', 'aria-checked': on ? 'true' : 'false', disabled: props.disabled, onClick: toggle }));
  }

  /* Badge: small status label (shadcn Badge / Tetrisly Badge). */
  function Badge(props) {
    var tone = props.tone || 'brand';
    return h('span', { className: cx('eb-pill', tone !== 'brand' && 'eb-pill-' + tone, props.className) },
      props.icon ? h(Icon, { name: props.icon, size: 'sm' }) : null, props.children);
  }

  /* ---------- StatCard (new in DS2): one big number, counts up, optional ring ---------- */
  function useCountUp(to, ms) {
    var st = React.useState(0), v = st[0], set = st[1];
    React.useEffect(function () {
      var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
      if ((mq && mq.matches) || typeof to !== 'number') { set(to); return; }
      var t0 = null, raf;
      function step(t) { if (t0 === null) t0 = t; var p = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - p, 3); set(Math.round(to * e)); if (p < 1) raf = requestAnimationFrame(step); }
      raf = requestAnimationFrame(step);
      function stop() { if (mq.matches) { cancelAnimationFrame(raf); set(to); } }
      if (mq && mq.addEventListener) mq.addEventListener('change', stop);
      return function () { cancelAnimationFrame(raf); if (mq && mq.removeEventListener) mq.removeEventListener('change', stop); };
    }, [to]);
    return v;
  }
  function StatCard(props) {
    var shown = useCountUp(props.value, props.duration || 1200);
    var ring = props.ring != null ? Math.max(0, Math.min(100, props.ring)) : null;
    var st = React.useState(false), drawn = st[0], setDrawn = st[1];
    React.useEffect(function () { var id = requestAnimationFrame(function () { setDrawn(true); }); return function () { cancelAnimationFrame(id); }; }, []);
    var C = 2 * Math.PI * 26;
    var sp = props.spark && props.spark.length > 1 ? (function (a) { var mx = Math.max.apply(null, a), mn = Math.min.apply(null, a), r = mx - mn || 1; return a.map(function (v, i) { return [Math.round(i * 96 / (a.length - 1)), Math.round(30 - (v - mn) / r * 26)]; }); })(props.spark) : null;
    return h('div', { className: cx('eb-stat', props.tone && props.tone !== 'surface' && 'is-' + props.tone, props.className) },
      props.tone === 'brand' ? h(BridgeBand, { className: 'eb-stat-bridge' }) : null,
      h('div', { className: 'eb-stat-top' },
        h('span', { className: 'eb-stat-label' }, props.label),
        props.icon ? h('span', { className: 'eb-stat-icon', 'aria-hidden': 'true' }, h(Icon, { name: props.icon })) : null),
      h('div', { className: 'eb-stat-main' },
        h('div', { className: 'eb-stat-value', 'aria-label': props.prefix ? props.prefix + props.value + (props.suffix || '') : String(props.value) + (props.suffix || '') },
          props.prefix || '', shown, props.suffix ? h('small', null, props.suffix) : null),
        sp ? h('svg', { className: 'eb-stat-spark', viewBox: '-3 -3 102 36', 'aria-hidden': 'true' }, h('polyline', { points: sp.map(function (p) { return p.join(','); }).join(' '), fill: 'none' }), h('circle', { cx: sp[sp.length - 1][0], cy: sp[sp.length - 1][1], r: 3 })) : null,
        ring != null ? h('div', { className: 'eb-stat-ring', 'aria-hidden': 'true' },
          h('svg', { viewBox: '0 0 64 64' },
            h('circle', { className: 'trk', cx: 32, cy: 32, r: 26, fill: 'none', strokeWidth: 7 }),
            h('circle', { className: 'arc', cx: 32, cy: 32, r: 26, fill: 'none', strokeWidth: 7, strokeDasharray: C, strokeDashoffset: drawn ? C * (1 - ring / 100) : C }))) : null),
      props.delta || props.note ? h('div', { className: 'eb-stat-foot' },
        props.delta ? h('span', { className: cx('eb-stat-delta', props.trend === 'up' && 'is-up') }, props.delta) : null,
        props.note ? h('span', null, props.note) : null) : null);
  }

  /* TopBar (new in DS3): search with Ctrl K, quick status chips, notifications, the learner's chip (Veylix + Fleetora). */
  function TopBar(props) {
    var input = useRef(null);
    React.useEffect(function () {
      function k(e) { if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K') && input.current) { e.preventDefault(); input.current.focus(); } }
      document.addEventListener('keydown', k); return function () { document.removeEventListener('keydown', k); };
    }, []);
    var mobile = props.device === 'mobile';
    return h('header', { className: cx('eb-topbar', mobile && 'is-mobile') },
      mobile ? h('img', { className: 'eb-nav-logo', src: LOGO_SRC, alt: 'EduBridge Learning' }) :
        h('label', { className: 'eb-topbar-search' }, h(Icon, { name: 'search', size: 'sm' }),
          h('input', { ref: input, type: 'search', placeholder: props.placeholder || 'Search courses, tests, jobs', 'aria-label': 'Search' }),
          h('kbd', null, 'Ctrl K')),
      !mobile && props.chips ? h('div', { className: 'eb-topbar-chips' }, props.chips.map(function (c, i) { return c.hello ? h('span', { key: i, className: 'eb-topbar-hello' }, h('img', { src: /Evening/.test(c.hello) ? 'img/moon.svg' : 'img/sun-behind-cloud.svg', alt: '', width: 40, height: 40 }), h('span', null, h('span', null, c.hello + ', ', h('b', null, c.name)), h('small', null, c.when))) : h('span', { key: i, className: 'eb-topbar-chip' }, c.icon ? h(Icon, { name: c.icon, size: 'sm' }) : null, h('span', null, h('small', null, c.label), h('b', null, c.value))); })) : null,
      h('span', { className: 'eb-nav-spacer' }),
      mobile ? h('button', { type: 'button', className: 'eb-icon-btn', 'aria-label': 'Search' }, h(Icon, { name: 'search' })) : null,
      h('button', { type: 'button', className: 'eb-icon-btn eb-topbar-bell', 'aria-label': props.unread ? 'Notifications, ' + props.unread + ' new' : 'Notifications' }, h(Icon, { name: 'bell' }), props.unread ? h('i', { 'aria-hidden': 'true' }) : null),
      h('span', { className: 'eb-topbar-user' }, h('span', { className: 'eb-avatar', 'aria-hidden': 'true' }, props.initials || 'RM'),
        mobile ? null : h('span', null, h('b', null, props.name || 'Rohan Mehta'), h('small', null, props.role || 'Learner'))));
  }


  /* ---------- DS5 brand layer (19 Dec): the bridge curve from the EB Learning logo ---------- */
  var RIYA_SM = '/_blob/c1c8db13eec1cbc6dd39bf530fb9d2c2.webp'; /* 240px WebP, 10 KB: cards use this, never the 231 KB PNG */
  /* Drawn on a 400x200 box and stretched to the card. Upper edge = the logo's navy swoosh, lower edge = its charcoal swoosh. */
  var BAND_TOP = 'M0 200 C110 128 250 100 400 104';
  var BAND_LOW = 'M400 140 C255 132 120 152 0 200';
  var BAND = BAND_TOP + ' L400 140 C255 132 120 152 0 200 Z';
  /* Ribbon 2 = everything under the lower swoosh, down to the card's bottom edge. */
  var BAND_UNDER = BAND_LOW + ' L400 200 Z';
  /* Soft shadow instead of strokes: a thin strip just above the lower swoosh, fading upward, drawn with ribbon 2 so it also falls on Riya. */
  var BAND_SHADE = 'M400 131 C255 123 120 143 0 191 L0 200 C120 152 255 132 400 140 Z';
  var GRAIN = 'data:image/png;base64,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'; /* 3 KB tiled grain, drawn once: frosted-glass noise without a live filter */
  function ribbonGrad(id, a, b, c) {
    return h('linearGradient', { id: id, x1: 0, y1: 1, x2: 1, y2: 0 },
      h('stop', { offset: 0, style: { stopColor: 'var(' + a + ')' } }), h('stop', { offset: 0.55, style: { stopColor: 'var(' + b + ')' } }), h('stop', { offset: 1, style: { stopColor: 'var(' + c + ')' } }));
  }
  /* BridgeBand: the logo's two swooshes as two filled ribbons with glass grain. Ribbon 1 between the curves (--rb-1..3), ribbon 2 under them (--rc-1..3).
     part: 'upper' or 'lower' draws one ribbon, so Riya can sit between them; default draws both. */
  function BridgeBand(props) {
    var id = useId('eb-bb-'), up = props.part !== 'lower', low = props.part !== 'upper';
    return h('svg', { className: cx('eb-bridge', props.part && 'is-' + props.part, props.className), viewBox: '0 0 400 200', preserveAspectRatio: 'none', 'aria-hidden': 'true', focusable: 'false' },
      h('defs', null,
        ribbonGrad(id + 'g', '--rb-1', '--rb-2', '--rb-3'), ribbonGrad(id + 'u', '--rc-1', '--rc-2', '--rc-3'),
        h('pattern', { id: id + 'n', patternUnits: 'userSpaceOnUse', width: 32, height: 32 }, h('image', { href: GRAIN, width: 32, height: 32 })),
        h('linearGradient', { id: id + 's', x1: 0, y1: 0, x2: 1, y2: 0 },
          h('stop', { offset: 0, stopColor: '#fff', stopOpacity: 0 }), h('stop', { offset: 0.5, stopColor: '#fff', stopOpacity: 0.55 }), h('stop', { offset: 1, stopColor: '#fff', stopOpacity: 0 })),
        h('linearGradient', { id: id + 'd', x1: 0, y1: 0, x2: 0, y2: 1 }, h('stop', { offset: 0, stopColor: '#1d243b', stopOpacity: 0 }), h('stop', { offset: 1, stopColor: '#1d243b', stopOpacity: 0.2 })),
        h('clipPath', { id: id + 'c' }, h('path', { d: BAND }))),
      up ? h('g', null,
        h('path', { className: 'eb-bridge-fill', d: BAND, fill: 'url(#' + id + 'g)' }),
        h('path', { className: 'eb-bridge-grain', d: BAND, fill: 'url(#' + id + 'n)' }),
        h('g', { clipPath: 'url(#' + id + 'c)' }, h('rect', { className: 'eb-bridge-shine', x: -110, y: 0, width: 90, height: 200, fill: 'url(#' + id + 's)' }))) : null,
      low ? h('g', null,
        h('path', { className: 'eb-bridge-shade', d: BAND_SHADE, fill: 'url(#' + id + 'd)' }),
        h('path', { className: 'eb-bridge-fill eb-bridge-under', d: BAND_UNDER, fill: 'url(#' + id + 'u)' }),
        h('path', { className: 'eb-bridge-grain', d: BAND_UNDER, fill: 'url(#' + id + 'n)' }),
) : null);
  }
  /* GlassFrame: the "frame in a frame". A thin see-through ring, then a white body (Nexa study). No blur. */
  function GlassFrame(props) {
    return h(props.as || 'div', { className: cx('eb-frame', props.className) }, h('div', { className: 'eb-frame-body' }, props.children));
  }

  /* GlassIcon glyphs, drawn per icon (Nexa method): b = one solid piece behind, f = the glass shape in front, d = detail lines.
     32-unit grid. Glass is a 62% gradient + white sheen + bright edge; no blur, so it stays cheap. */
  var GLASS = {
    home: { b: '<circle cx="9" cy="9.5" r="6"/>', f: 'M18 4.5 27.4 11.5Q28 12 28 12.8V26Q28 28 26 28H21.5V21.5Q21.5 20.5 20.5 20.5H15.5Q14.5 20.5 14.5 21.5V28H10Q8 28 8 26V12.8Q8 12 8.6 11.5Z' },
    book: { b: '<rect x="4" y="4" width="14" height="20" rx="3"/>', f: 'M12 8H25Q28 8 28 11V25Q28 28 25 28H12Q9 28 9 25V11Q9 8 12 8Z', d: 'M13.5 14H23.5M13.5 18.5H20' },
    mic: { b: '<rect x="11" y="3" width="10" height="16" rx="5"/>', f: 'M5 13H8A8 8 0 0 0 24 13H27A11 11 0 0 1 17.5 23.9V27H21.5V29.5H10.5V27H14.5V23.9A11 11 0 0 1 5 13Z' },
    briefcase: { b: '<rect x="10" y="3.5" width="12" height="9" rx="3"/>', f: 'M8 9H24Q28 9 28 13V24Q28 28 24 28H8Q4 28 4 24V13Q4 9 8 9Z', d: 'M4.5 17.5H27.5M16 16V19' },
    award: { b: '<path d="M10.5 18 7 29 12 27 15 31 17 20Z"/><path d="M21.5 18 25 29 20 27 17 31 15 20Z"/>', f: 'M16 3A10 10 0 1 1 16 23A10 10 0 1 1 16 3Z', d: 'M16 8.5 17.4 11.6 20.7 11.9 18.2 14.1 19 17.4 16 15.6 13 17.4 13.8 14.1 11.3 11.9 14.6 11.6Z' },
    file: { b: '<circle cx="23.5" cy="21.5" r="6.5"/>', f: 'M10 3H19L25 9V26Q25 29 22 29H10Q7 29 7 26V6Q7 3 10 3Z', d: 'M11 11H17M11 15H20M11 19H15.5' },
    clock: { b: '<rect x="3" y="3" width="13" height="13" rx="4"/>', f: 'M18 7A11 11 0 1 1 18 29A11 11 0 1 1 18 7Z', d: 'M18 12V18L22 21' },
    play: { b: '<path d="M5 7.2Q5 5 7 6.2L18 13.8Q19.6 15 18 16.2L7 23.8Q5 25 5 22.8Z"/>', f: 'M11 6.2Q11 4 13.2 5.3L27 14.3Q29 15.6 27 16.9L13.2 25.9Q11 27.2 11 25Z' },
    riya: { b: '<rect x="16" y="3.5" width="13" height="10" rx="4"/>', f: 'M9 7H19Q24 7 24 12V19Q24 24 19 24H13.5L8.5 28V23.8Q4 23.2 4 19V12Q4 7 9 7Z', d: 'M9.5 15.5H9.6M14 15.5H14.1M18.5 15.5H18.6' },
    category: { b: '<rect x="10" y="10" width="12" height="12" rx="3"/>', f: 'M6 3H12Q15 3 15 6V12Q15 15 12 15H6Q3 15 3 12V6Q3 3 6 3ZM20 3H26Q29 3 29 6V12Q29 15 26 15H20Q17 15 17 12V6Q17 3 20 3ZM6 17H12Q15 17 15 20V26Q15 29 12 29H6Q3 29 3 26V20Q3 17 6 17ZM20 17H26Q29 17 29 20V26Q29 29 26 29H20Q17 29 17 26V20Q17 17 20 17Z' }
  };
  var glassSeq = 0;
  function glassSvg(name) {
    var g = GLASS[name] || GLASS.book, id = 'egi' + (++glassSeq);
    return '<svg viewBox="0 0 32 32" width="100%" height="100%"><defs>' +
      '<linearGradient id="' + id + 'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--gi-back-1)"/><stop offset="1" style="stop-color:var(--gi-back-2)"/></linearGradient>' +
      '<linearGradient id="' + id + 'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--gi-glass-1)"/><stop offset="1" style="stop-color:var(--gi-glass-2)"/></linearGradient>' +
      '<radialGradient id="' + id + 'h" cx=".25" cy=".9" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + id + 'e" x1="0" y1="0" x2="1" y2="1"><stop offset=".15" stop-color="#fff"/><stop offset=".55" style="stop-color:var(--gi-glass-2)"/><stop offset="1" stop-color="#fff" stop-opacity=".1"/></linearGradient>' +
      '</defs><g class="eb-gi-back" fill="url(#' + id + 'b)">' + g.b + '</g><g class="eb-gi-front">' +
      '<path d="' + g.f + '" fill="url(#' + id + 'g)" fill-opacity=".62"/>' +
      '<path d="' + g.f + '" fill="url(#' + id + 'h)" opacity=".5"/>' +
      '<path d="' + g.f + '" fill="none" stroke="url(#' + id + 'e)" stroke-width=".9"/>' +
      (g.d ? '<path d="' + g.d + '" fill="none" class="eb-gi-detail" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>' : '') +
      '</g></svg>';
  }
  /* GlassIcon: one of the 10 drawn glass glyphs above on a soft flat tile. Unknown names fall back to book. */
  function GlassIcon(props) {
    var svg = React.useMemo(function () { return glassSvg(props.name); }, [props.name]);
    return h('span', { className: cx('eb-gicon', props.size && 'is-' + props.size, props.className), role: props.label ? 'img' : undefined, 'aria-label': props.label, 'aria-hidden': props.label ? undefined : 'true', dangerouslySetInnerHTML: { __html: svg } });
  }

  function ctaBtn(props) {
    return props.action ? h('button', { type: 'button', className: 'eb-banner-cta', onClick: props.onAction }, h('span', null, props.action), h(Icon, { name: 'arrowRight', size: 'sm' })) : null;
  }
  /* Riya sits between the two ribbons: ribbon 1 behind her, ribbon 2 in front of her feet. */
  function riyaOnBridge(props) {
    return props.riya === false ? null : h('img', { className: 'eb-banner-riya', src: RIYA_SM, alt: '', width: 120, height: 97, decoding: 'async' });
  }

  /* CourseBanner: Aniket's sketch. Badges, course name, description; Riya sits between the two bridge ribbons. No icons, no button. */
  function CourseBanner(props) {
    return h('article', { className: cx('eb-brand-card', 'eb-banner', 'is-' + (props.tone || 'career'), props.className) },
      h(BridgeBand, { part: 'upper' }),
      riyaOnBridge(props),
      h(BridgeBand, { part: 'lower' }),
      h('div', { className: 'eb-banner-body' },
        props.badges ? h('div', { className: 'eb-banner-badges' }, props.badges.map(function (b, i) { return h('span', { key: i, className: 'eb-pill eb-pill-glass' }, b); })) : null,
        h('h3', { className: 'eb-banner-title' }, props.title),
        props.description ? h('p', { className: 'eb-banner-desc' }, props.description) : null));
  }

  /* HeroCard: the greeting at the top of Home. The strongest card on the screen, one per screen. */
  function HeroCard(props) {
    return h('section', { className: cx('eb-brand-card', 'eb-hero', 'is-' + (props.tone || 'career'), props.className), 'aria-label': props.label || 'Today' },
      h(BridgeBand, { part: 'upper' }),
      riyaOnBridge(props),
      h(BridgeBand, { part: 'lower' }),
      h('div', { className: 'eb-banner-body' },
        props.eyebrow ? h('div', { className: 'eb-banner-badges' }, h('span', { className: 'eb-pill eb-pill-glass' }, props.eyebrow)) : null,
        h('h2', { className: 'eb-hero-title' }, props.greeting || 'Good morning, Rohan'),
        props.message ? h('p', { className: 'eb-banner-desc' }, props.message) : null,
        props.next ? h('div', { className: 'eb-hero-next' },
          h(GlassIcon, { name: props.nextIcon || 'play', size: 'sm' }),
          h('span', { className: 'eb-hero-next-text' }, h('small', null, props.nextLabel || 'Up next'), h('b', null, props.next)),
          ctaBtn(props)) : ctaBtn(props)));
  }

  /* RiyaGuide: Riya says one thing about today and offers 2-3 next steps. The platform "speaks to you". */
  function RiyaGuide(props) {
    return h('section', { className: cx('eb-frame', 'eb-guide', props.className), 'aria-label': 'Riya suggests' },
      h('div', { className: 'eb-frame-body eb-guide-body' },
        h('img', { className: 'eb-guide-riya', src: RIYA_SM, alt: '', width: 120, height: 97, decoding: 'async' }),
        h('div', { className: 'eb-guide-main' },
          h('span', { className: 'eb-guide-name' }, 'Riya'),
          h('p', { className: 'eb-guide-says' }, props.says),
          props.chips ? h('div', { className: 'eb-guide-chips' }, props.chips.map(function (c, i) {
            return h('button', { key: i, type: 'button', className: cx('eb-chip', i === 0 && 'is-primary'), onClick: props.onChip ? function () { props.onChip(c, i); } : undefined }, c);
          })) : null)));
  }

  window.EduBridge = Object.assign(window.EduBridge || {}, {
    Screen: Screen, Icon: Icon, Button: Button, TextInput: TextInput, OtpInput: OtpInput, Checkbox: Checkbox, Radio: Radio,
    Card: Card, CourseCard: CourseCard, ProgressBar: ProgressBar, AppNav: AppNav, Sheet: Sheet, Toast: Toast, EmptyState: EmptyState, Riya: Riya,
    LessonHeader: LessonHeader, HintCard: HintCard, Tabs: Tabs, Switch: Switch, Badge: Badge, StatCard: StatCard, TopBar: TopBar,
    BridgeBand: BridgeBand, GlassFrame: GlassFrame, GlassIcon: GlassIcon, CourseBanner: CourseBanner, HeroCard: HeroCard, RiyaGuide: RiyaGuide
  });
})();
