-- ===== member 17 [script] name='' spec=0003
on startMovie
  global start, gtechlist, gclinlist, gtechmax, gclinmax, ¬
gselflist, gselfmax, gReadFile, gDriveSource, gCME, gplatform,gGetFile,gUserName,gWhatAesToRead,gCarryPassword
  put "" into field "UserStats"
  put gCME into field "gCME"
  put gUserName into field "NewName"
  set gUserName = field "NewName"
  put gWhatAesToRead into field "WhatAesToRead"
  set gWhatAesToRead = field "WhatAesToRead"
  repeat with ss = 43 to 48
    set the cursor of sprite (ss) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  set var1=random(8999)+1000
  set var2=integer((var1*var1-14200)/20)
  put var1&&"-"&&var2 into field "Output"
  put "" into field "input"
end

-----------------------------------------------------------------------

on check 
  global gCME 
  if field "gchars" >= 2 then
    go to frame 17
    dontPassEvent
  else
    check2
    dontPassEvent
  end if
end


-----------------------------------------------------------------------

on check2
  global gCME 
  if gCME < 3 then
    go to frame 4
  else
    if gCME = 3 && line 49 of field "userstats"= "0" then
      go to frame 10
    end if 
  end if
end


-----------------------------------------------------------------------

on writeToFile
  global gUpdateUserAesFile
  set gUpdateUserAesFile = field "WhatAesToRead"
  if objectP(myFile) then set myFile = 0
  set Aes= gUpdateUserAesFile
  set theFile = the text of field "Userstats"
  set myFile = new(xtra "fileio")
  put the moviePath=Aes
  if the moviePath = ""then
    nothing
  else
    createFile( myFile, Aes)
    openFile( myFile, Aes,0)
    setfinderinfo( myfile, "TEXT ttxt")
    writeString( myFile, theFile)
  end if
  closeFile (myFile)
  set myFile = 0
end writeToFile

-----------------------------------------------------------------------

on readFromFileAesUserFile
  global gGetFile
  set gGetFile = field "WhatAesToRead"
  if objectP (myFile) then set myFile= 0
  set myFile = new(xtra "fileio")
  set Aes001=(gGetFile)
  if not voidP(Aes001) and not (Aes001= EMPTY) then
    openFile(myFile, Aes001, 1)
    if status (myFile) = 0 then
      set theFile = readFile(myFile)
      put theFile into field "Userstats"
    end if
  end if
  closeFile(myFile)
  set myFile =0
end readFromFileAesUserFile

-----------------------------------------------------------------------

on highlight
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = member 2
    repeat while rollOver (47)
      set the castnum of sprite 47 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go "yes"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (43) then
    put the castnum of sprite 43 into variable
    set variable = member 2
    repeat while rollOver (43)
      set the castnum of sprite 43 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go to frame 6
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 43 to variable
    updatestage
  else
    nothing
  end if
end highlight

-----------------------------------------------------------------------

on highlight2
  if rollOver (47) then
    put the castnum of sprite 47 into variable
    set variable = member 2
    repeat while rollOver (47)
      set the cursor of sprite (47) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 47 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go "restart"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 47 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (43) then
    put the castnum of sprite 43 into variable
    set variable = member 2
    repeat while rollOver (43)
      set the cursor of sprite (43) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 43 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        go "quit2"
        abort
      end if
      updatestage 
    end repeat
    set variable = member 1
    set the castnum of sprite 43 to variable
    updatestage
  else
    nothing
  end if
  
end highlight2

-- ===== member 18 [script] name='' spec=0001
on exitFrame
  global gUserName
  put gUserName into field "NewName"
  set gUserName = field "NewName"
  if field "NewName" = "Dear Viewer" then
    go "noAmc"
  end if
end

-- ===== member 19 [script] name='' spec=0001
on exitFrame
  global gUserName,gWhatAesToRead,gCarryPassword
  set gWhatAesToRead = field "WhatAesToRead"
  set gUserName = field "NewName"
  go the frame
end

-- ===== member 20 [script] name='' spec=0001
on exitFrame
  highlight
  updatestage
  go the frame
end

-- ===== member 21 [script] name='' spec=0001
on exitFrame
  quit
end

-- ===== member 22 [script] name='' spec=0001
on exitFrame
  global gUserName,gWhatAesToRead
  put gUserName into field "NewName"
  set gUserName = field "NewName"
  put gWhatAesToRead into field "WhatAesToRead"
  set gWhatAesToRead = field "WhatAesToRead"
  go to frame 1 of movie "quiz"
end

-- ===== member 23 [script] name='' spec=0001
on exitFrame
  highlight2
  updatestage
  go the frame
end

-- ===== member 24 [script] name='' spec=0001
on exitFrame
  clearGlobals
  go to frame 1 of movie "macintro"
end

-- ===== member 25 [script] name='' spec=0001
on exitFrame
  clearGlobals
  go to frame 1 of movie "Bib1"
end

-- ===== member 26 [script] name='' spec=0001
on exitFrame
  go to frame 20
end

-- ===== member 27 [script] name='' spec=0001
on exitFrame
  global gCarryPassword
  readFromFileAesUserFile
  put line 49 of field "UserStats" into field "line49chars"
  put the number of chars of field "line49chars" into field "gchars"
  if line 3 of field "UserStats" = "Browsing No CME" then
    go to frame 3
  else
    go to frame 2
  end if
end if


end

-- ===== member 28 [script] name='' spec=0001
on exitFrame
  writeTofile
end

-- ===== member 29 [script] name='' spec=0001
on exitframe
  global gCarryPassword
  
  set var1=random(8999)+1000
  set var2=(var1*var1-14200)/20
  put var1&&"-"&&var2 into field "Output"
  
  put line 1 of field "Output" into line 49 of field "Userstats"
  put gCarryPassword into line 3 of field "password" 
  put gCarryPassword into line 3 of field "Userstats"
end

-- ===== member 30 [script] name='' spec=0001
on exitFrame
  readFromFileAesUserFile
  put line 49 of field "UserStats" into field "OLDCMECREDIT"
  
end

-- ===== member 31 [script] name='' spec=0001
on exitFrame
  check
  dontPassEvent
end

