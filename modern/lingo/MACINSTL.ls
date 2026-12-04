-- ===== member 32 [script] name='' spec=0003
on StartMovie
  put "" into field "AesDirectoryvalue"
  put "" into field "AesFilevalue"
  put "" into field "myfield"
  repeat with ss = 43 to 48
    set the cursor of sprite (ss) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
end

-----------------------------------------------------------------------

on stopMovie
  put "" into field "AesDirectoryvalue"
  put "" into field "AesFilevalue"
end

-----------------------------------------------------------------------

on animationRoll spriteList,FirstList,SecondList
  repeat with SpriteSwitch = 1 to count(spriteList)
    set thisSprite = getAt(spriteList,SpriteSwitch)
    if rollOver(thisSprite) then
      set the member of sprite thisSprite = getAt(FirstList,SpriteSwitch)
    else
      set the member of sprite thisSprite = getAt(SecondList,SpriteSwitch)
    end if
  end repeat
end  

-----------------------------------------------------------------------

on createAesDirectory
  set retVal to CreateDirectory(field "AesDirectory")
  put retVal into field "AesDirectoryValue"
  put GetMessage(retVal) into field "AesDirectoryCreated" 
end

-----------------------------------------------------------------------

on endSetUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, false
  end repeat
end

-----------------------------------------------------------------------

on GetMessage theNum
  case theNum of
    0: set message to "successful completion"
    -1: set message to "General error of unknown origin"
    -7: set message to "File not found"
    -14: set message to "Destination disk full"
    -15: set message to "Directory not found"
    -17: set message to "Directory creation failure"
    otherwise set message to "unknown error code"
  end case
  return(message)
end

-----------------------------------------------------------------------

on setUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, true
  end repeat
end

-----------------------------------------------------------------------

on writeToFile
  global gMacintoshHD
  set gMacintoshHD = field "MACHD"
  if objectP(myFile) then set myFile = 0
  set Aes= gMacintoshHD&(":Aes:")
  set theFile = the text of field "myfield"&Return
  set myFile = new(xtra "fileio")
  put the moviePath=Aes
  if the moviePath = ""then
    alert "No moviePath! Please Try Again"
  else
    createFile( myFile, Aes&"Aes.txt")
    openFile( myFile, Aes&"Aes.txt",0)
    setfinderinfo( myfile, "TEXT ttxt")
    writeString( myFile, theFile)
  end if
  closeFile (myFile)
  set myFile = 0
end writeToFile

-----------------------------------------------------------------------

on writeToFile2
  global gMacintoshHD
  if objectP(myFile) then set myFile = 0
  -- set AesDummyFile=("C:\Aes\")
  set AesDummyFile = gMacintoshHD&(":Aes:")
  set theFile = the text of field "dummy1"&Return
  set myFile = new(xtra "fileio")
  put the moviePath=AesDummyFile
  if the moviePath = ""then
    alert "No moviePath! Please Try Again"
  else
    createFile( myFile, AesDummyFile&"1.txt")
    openFile( myFile, AesDummyFile&"1.txt",0)
    setfinderinfo( myfile, "TEXT ttxt")
    writeString( myFile, theFile)
  end if
  closeFile (myFile)
  set myFile = 0
end writeToFile2

-----------------------------------------------------------------------

-- ===== member 34 [script] name='' spec=0001
on exitFrame
  ---Check of Ase folder----
  set retVal to DirectoryExists(field "AesDirectory")
  put retVal into field "AesDirectoryvalue"
  put GetMessage(retVal) into field "AesDirectorymessage"
  
  
  ---Check for Ase text file----
  set retVal to FileExists(field "AesFile")
  put retVal into field "AesFilevalue"
  put GetMessage(retVal) into field "AesFilemessage"
end

-- ===== member 35 [script] name='' spec=0001
on exitFrame
  if field "AesDirectoryvalue" = "-15" then
    go "Aesfolder"
  else
    if field "AesFilevalue" = "-7" then
      go "AesFile"
    else
      continue
    end if
  end if
end if
end

-- ===== member 36 [script] name='' spec=0001
on exitframe
  setUpSprites [45,47]
  animationRoll [45,47],[2,4],[1,3]
  updatestage
  continue
  go to frame 23
end

-- ===== member 37 [script] name='' spec=0001
on exitFrame
  createAesDirectory
  writeToFile
  writeToFile2
  continue
end

-- ===== member 38 [script] name='' spec=0001
on exitFrame
  writeToFile2
  go to frame 1 of movie "macintro"
end

-- ===== member 39 [script] name='' spec=0001
on exitFrame
  go "exit"
end

-- ===== member 40 [script] name='' spec=0001
on mouseUp
  endSetUpSprites [45,47]
  updatestage
  go to frame "quit"
end

-- ===== member 41 [script] name='' spec=0001
on mouseUp
  endSetUpSprites [45,47]
  updatestage
  go to frame 60
end

-- ===== member 42 [script] name='' spec=0001
on exitFrame
  quit
end

-- ===== member 43 [script] name='' spec=0001
on exitFrame
  writeToFile
end

-- ===== member 44 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "password"
end

-- ===== member 45 [script] name='' spec=0001
on exitframe
  setUpSprites [45,47]
  animationRoll [45,47],[2,4],[1,3]
  updatestage
  continue
end

-- ===== member 46 [script] name='' spec=0001
on exitframe
  setUpSprites [45,47]
  animationRoll [45,47],[2,4],[1,3]
  updatestage
  go to frame 206
end

-- ===== member 47 [script] name='' spec=0001
on mouseUp
  endSetUpSprites [45,47]
  updatestage
  go to frame 245
end

-- ===== member 60 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "macintro"
end

-- ===== member 74 [script] name='' spec=0001
on exitFrame
  
  ---------folder------
  put getOSDirectory () into field "MAC"
  set the itemDelimiter = ":"
  put item 1 of field "MAC" into field "MACHD"
  put field "MACHD"&":" into field "MACHD2"
  put field "MACHD2"&"Aes" into field "AesDirectory"
  
  -----file--------
  put getOSDirectory () into field "MAC"
  set the itemDelimiter = ":"
  put item 1 of field "MAC" into field "MACFILE"
  put field "MACFILE"&":" into field "MACFILE2"
  put field "MACHD2"&"Aes"&":Ase.txt" into field "AesFile"
  
end

