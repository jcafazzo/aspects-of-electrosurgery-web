-- ===== member 4 [script] name='' spec=0003
on startMovie
  global start, gtechlist, gclinlist, gtechmax, gclinmax, ¬
gselflist, gselfmax, gReadFile, gDriveSource, gplatform,gGetFile,gUserName,gWhatAesToRead,gCarryPassword
  
  put gUserName into field "NewName"
  set gUserName = field "NewName"
  put gWhatAesToRead into field "WhatAesToRead"
  set gWhatAesToRead = field "WhatAesToRead"
  put gCarryPassword into field "Password"
  set gCarryPassword = field "Password"
end

-- ===== member 5 [script] name='' spec=0001
on exitFrame
  global gUserName,gWhatAesToRead,gCarryPassword
  set gWhatAesToRead = field "WhatAesToRead"
  set gUserName = field "NewName"
  set gCarryPassword = field "Password"
  -- go the frame
  go to frame 1 of movie "macmenu"
end

